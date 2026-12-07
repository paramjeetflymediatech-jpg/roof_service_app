const express = require("express");
const router = express.Router();
const dataDeletionController = require("../controllers/dataDeletion.controller");
const { verifyTurnstile } = require("../middlewares/turnstile.middleware");

// POST /api/data-deletion - Submit data deletion request from web
router.post("/", verifyTurnstile, dataDeletionController.submitDataDeletionRequest);

module.exports = router;
