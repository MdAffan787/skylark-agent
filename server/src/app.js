const express = require("express");
const cors = require("cors");

const queryRoutes = require("./routes/queryRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Skylark AI Agent Running...");
});

app.use("/api/query", queryRoutes);

module.exports = app;