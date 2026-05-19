const express = require("express");
const mongoose = require("mongoose");

const eventRoutes = require("./routes/eventRoutes");
const registrationRoutes = require("./routes/registrationRoutes");

const app = express();

app.use(express.json());


mongoose.connect("mongodb+srv://talharajput12312_db_user:8dkcFlJEwwvR92nB@cluster0.btq5tqf.mongodb.net/eventDB?retryWrites=true&w=majority&appName=Cluster0")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

app.use("/events", eventRoutes);
app.use("/registrations", registrationRoutes);

app.get("/", (req, res) => {
    res.send("Event Registration System Running");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});