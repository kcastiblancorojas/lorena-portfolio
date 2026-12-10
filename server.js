//import express from "express";
//var express = require("express");
//var app = express();
import config from "./config/config.js";
import app from "./server/express.js";
import router from "./server/assets-router.js";
import mongoose from "mongoose";
mongoose
  .connect(config.mongoUri, { dbName: "Portfolio" })
  .then(() => {
    console.log("Connected to the database!");
  })
  .catch((err) => {
    console.log(`unable to connect to database: ${err.message}`);
  });
//const assetsRouter = require("./server/assets-router");
app.use("/src", router);
app.get("/", function (req, res) {
  res.json({ message: "Welcome to My Portfolio application." });
});
app.listen(config.port);
console.log(`Server running at http://localhost:${config.port}/`);
//module.exports = app;
export default app;
