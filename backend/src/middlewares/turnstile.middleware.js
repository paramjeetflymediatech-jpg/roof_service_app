const fs = require("fs");
const axios = require("axios");

const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

let warnedMissingSecret = false;

/**
 * Remove any files written by multer before Turnstile verification failed.
 */
async function cleanupUploadedFiles(req) {
  const files = [];
  if (Array.isArray(req.files)) {
    files.push(...req.files);
  } else if (req.files && typeof req.files === "object") {
    for (const group of Object.values(req.files)) {
      if (Array.isArray(group)) files.push(...group);
    }
  }
  if (req.file) {
    files.push(req.file);
  }

  await Promise.all(
    files
      .map((file) => file?.path)
      .filter(Boolean)
      .map((filePath) =>
        fs.promises.unlink(filePath).catch((err) => {
          if (err.code !== "ENOENT") {
            console.error("[Turnstile] Failed to clean up upload:", filePath, err);
          }
        })
      )
  );
}

/**
 * Verify a Cloudflare Turnstile response token against Cloudflare's siteverify API.
 */
async function verifyTurnstileToken(token, remoteIp) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const params = new URLSearchParams();
  params.append("secret", secret);
  params.append("response", token);
  if (remoteIp) {
    params.append("remoteip", remoteIp);
  }

  const { data } = await axios.post(TURNSTILE_VERIFY_URL, params.toString(), {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    timeout: 5000,
  });

  return data;
}

/**
 * Express middleware to protect public form endpoints with Cloudflare Turnstile.
 */
async function verifyTurnstile(req, res, next) {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  // Read token from JSON body, FormData, standard Turnstile field, or header
  const rawToken =
    req.body?.turnstileToken ||
    req.body?.["cf-turnstile-response"] ||
    req.headers["x-turnstile-token"];
  const token = typeof rawToken === "string" ? rawToken.trim() : "";

  if (req.body && typeof req.body === "object") {
    delete req.body.turnstileToken;
    delete req.body["cf-turnstile-response"];
  }

  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      console.error("[Turnstile] TURNSTILE_SECRET_KEY is missing in production.");
      await cleanupUploadedFiles(req);
      return res.status(500).json({
        success: false,
        message: "Security verification is temporarily unavailable.",
      });
    }

    if (!warnedMissingSecret) {
      console.warn(
        "[Turnstile] TURNSTILE_SECRET_KEY is not set; skipping Turnstile verification in non-production."
      );
      warnedMissingSecret = true;
    }
    return next();
  }

  if (!token) {
    await cleanupUploadedFiles(req);
    return res.status(400).json({
      success: false,
      message: "Please complete the security verification check.",
    });
  }

  try {
    const remoteIp = req.headers["cf-connecting-ip"] || req.ip;
    const verification = await verifyTurnstileToken(token, remoteIp);

    if (!verification?.success) {
      console.warn("[Turnstile] Verification failed:", {
        path: req.originalUrl,
        errorCodes: verification?.["error-codes"] || [],
      });
      await cleanupUploadedFiles(req);
      return res.status(403).json({
        success: false,
        message: "Security verification failed. Please try again.",
      });
    }

    return next();
  } catch (error) {
    console.error("[Turnstile] Verification request error:", error.message);
    await cleanupUploadedFiles(req);
    return res.status(502).json({
      success: false,
      message: "Unable to verify security check. Please try again.",
    });
  }
}

module.exports = {
  verifyTurnstile,
  verifyTurnstileToken,
};
