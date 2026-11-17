const express = require("express");
const router = express.Router();

const {
  sendContactMessage,
  getContactMessages,
} = require("../controllers/contact.controllers");

router.post("/", sendContactMessage);
router.get("/contactmessage", getContactMessages);

module.exports = router;