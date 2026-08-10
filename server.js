const express = require("express");
 
const path = require("path");

const db = require("./db");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname)));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/contact", (req, res) => {

    const { name, email, message } = req.body;

    const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";

    db.query(sql, [name, email, message], (err, result) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                success: false,
                message: "Database Error!"
            });
        }

        res.json({
            success: true,
            message: "Message Sent Successfully!"
        });

    });

});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});