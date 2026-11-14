const fs = require("fs");
const path = require("path");
const { User } = require("../models");

function cleanString(str) {
  if (!str) return "";
  let cleaned = String(str).trim();
  if (
    (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
    (cleaned.startsWith("'") && cleaned.endsWith("'"))
  ) {
    cleaned = cleaned.substring(1, cleaned.length - 1).trim();
  }
  return cleaned;
}

function getAdminEnvCredentials() {
  let email = cleanString(process.env.ADMIN_EMAIL);
  let username = cleanString(process.env.ADMIN_USERNAME);
  let password = cleanString(process.env.ADMIN_PASSWORD);

  try {
    const envPaths = [
      path.join(process.cwd(), ".env"),
      path.join(process.cwd(), "backend", ".env"),
      path.resolve(__dirname, "../../.env"),
      path.resolve(__dirname, "../../../.env"),
      "D:\\roof_service_app\\backend\\.env",
      "D:\\roof_service_app\\.env",
    ];

    for (const p of envPaths) {
      if (fs.existsSync(p)) {
        const content = fs.readFileSync(p, "utf8");
        const lines = content.split("\n");
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith("#")) continue;
          const eqIdx = trimmed.indexOf("=");
          if (eqIdx !== -1) {
            const key = trimmed.slice(0, eqIdx).trim();
            const val = trimmed.slice(eqIdx + 1).trim();
            if (key === "ADMIN_EMAIL") email = cleanString(val);
            if (key === "ADMIN_USERNAME") username = cleanString(val);
            if (key === "ADMIN_PASSWORD") password = cleanString(val);
          }
        }
        if (password) break;
      }
    }
  } catch (err) {
    console.error("Error reading admin credentials from .env:", err);
  }

  return {
    email: email || "admin@roofservice.com",
    username: username || "admin",
    password: password || "Admin@123",
  };
}

async function syncAdminUser(targetEmail, newPlainPassword) {
  try {
    let user = await User.findOne({ where: { email: targetEmail } });

    if (!user) {
      user = await User.findOne({ where: { role: "admin" } });
    }

    if (user) {
      user.email = targetEmail;
      user.role = "admin";
      user.isActive = true;
      user.password = newPlainPassword; // beforeUpdate hook hashes with bcrypt automatically
      await user.save();
      console.log(`Synced admin credentials in DB for user id: ${user.id}, email: ${targetEmail}`);
    } else {
      user = await User.create({
        name: "Admin User",
        email: targetEmail,
        password: newPlainPassword, // beforeCreate hook hashes with bcrypt automatically
        role: "admin",
        isActive: true,
      });
      console.log(`Created new admin user in DB with email: ${targetEmail}`);
    }
    return user;
  } catch (err) {
    console.error("Failed to sync admin user in DB:", err);
    return {
      id: 1,
      name: "Admin User",
      email: targetEmail,
      role: "admin",
      isActive: true,
    };
  }
}

module.exports = {
  cleanString,
  getAdminEnvCredentials,
  syncAdminUser,
};
