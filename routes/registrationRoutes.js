const express = require("express");
const router = express.Router();

const Registration = require("../models/Registration");

// Register User
router.post("/", async (req, res) => {
    try {
        const registration = new Registration(req.body);
        await registration.save();
        res.json(registration);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get All Registrations
router.get("/", async (req, res) => {
    try {
        const registrations = await Registration.find().populate("eventId");
        res.json(registrations);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Cancel Registration
router.delete("/:id", async (req, res) => {
    try {
        await Registration.findByIdAndDelete(req.params.id);
        res.json({ message: "Registration Cancelled" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;