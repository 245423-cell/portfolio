const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const homeRouter = require("./home");
const aboutRouter = require("./about");
const skillsRouter = require("./skills");
const projectRouter = require("./project");
const servicesRouter = require("./services");
const contactRouter = require("./contact");
const certificationRouter = require("./certification");
const uploadRouter = require("./upload");

const app = express();
const port = 3000;


// Middleware
app.use(cors());
app.use(express.json());


// MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/portfolioDB")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });

  app.use("/uploads", express .static("uploads"));
// Routes
app.use("/home", homeRouter);
app.use("/about", aboutRouter);
app.use("/skills", skillsRouter);
app.use("/project", projectRouter);
app.use("/services", servicesRouter);
app.use("/contact", contactRouter);
app.use("/certification", certificationRouter);
app.use("/upload",uploadRouter);


// Server
app.listen(port, () => {
  console.log(`Server Running On Port ${port}`);
});