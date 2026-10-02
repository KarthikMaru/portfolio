if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

// const Contact = require("./models/contact");

const app = express();

const PORT = process.env.PORT || 8080;

const dbUrl =
    process.env.ATLASDB_URL ||
    "mongodb://127.0.0.1:27017/portfolio";

mongoose
    .connect(dbUrl)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.log("MongoDB Error:", err);
    });

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
    res.render("index");
});

app.get('/stocksense', (req, res) => {
    res.render('stocksense');
});

app.get('/insightai', (req, res) => {
    res.render('insightai');
});

app.get('/pishing', (req, res) => {
    res.render('pishing');
});

// app.post("/contact", async (req, res) => {
//     try {
//         const { name, email, message } = req.body;

//         const newContact = new Contact({
//             name,
//             email,
//             message
//         });

//         await newContact.save();

//         res.status(201).json({
//             success: true,
//             message: "Message sent successfully!"
//         });

//     } catch (err) {
//         console.log(err);

//         res.status(500).json({
//             success: false,
//             message: "Something went wrong. Please try again."
//         });
//     }
// });

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});