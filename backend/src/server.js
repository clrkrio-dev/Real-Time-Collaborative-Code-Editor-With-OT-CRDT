require("dotenv").config();

const express = require("express");
const { connectDatabase } = require("./config/database");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Collaborative Code Editor API",
        database: "PostgreSQL"
    });
});

const startServer = async () => {
    await connectDatabase();

    app.listen(process.env.PORT || 5000, () => {
        console.log(
            `Server running on http://localhost:${process.env.PORT || 5000}`
        );
    });
};

startServer();
