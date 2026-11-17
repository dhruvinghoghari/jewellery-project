const nodemailer = require("nodemailer");
const Contact = require("../models/contact");

// Send Contact Message
const sendContactMessage = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    // Save Contact Message in MongoDB
    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim(),
      phone: phone || "",
      subject: subject.trim(),
      message: message.trim(),
    });

    // Nodemailer Transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email Options
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_RECEIVER,
      replyTo: email.trim(),
      subject: `Jewellery Contact: ${subject.trim()}`,
      text: `
Name: ${name.trim()}
Email: ${email.trim()}
Phone Number: ${phone?.trim() || "Not provided"}
Subject: ${subject.trim()}

Message:
${message.trim()}
`,
    };

    // Send Email
    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: "Your message has been sent successfully!",
      contact,
    });
  } catch (error) {
    console.error("Contact error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to send your message. Please try again later.",
    });
  }
};

// Get All Contact Messages
const getContactMessages = async (req, res) => {
  try {
    const messages = await Contact.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      message: "Contact messages fetched successfully",
      messages,
    });
  } catch (error) {
    console.error("Get Contact Messages Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch contact messages",
    });
  }
};

module.exports = {
  sendContactMessage,
  getContactMessages,
};
