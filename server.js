
// We read the .env file before doing anything else 
const dotenv = require("dotenv");
// load the file 
dotenv.config();
const express = require('express');
const morgan = require('morgan');
const path = require("path");
const mongoose = require('mongoose');
const methodOverride = require("method-override");

const app = express();

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

const Car = require("./models/cars.js");

app.use(express.urlencoded({ extended: false}));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(morgan('dev'));

app.use(express.static(path.join(__dirname, "public")));

// server test route
app.get('/', (req, res) => {
    res.render("index.ejs");
});
// server new route
app.get('/cars/new', (req, res) => {
    res.render("new.ejs");
});

app.get("/cars/:carsId", async (req, res) => {
const carsId = req.params.carsId;
const findCar = await Car.findById(carsId);
res.render("show.ejs", {
  car : findCar
});

});

app.post("/cars", async (req, res) => {
// if(req.body.descrption){
//      res.send(req.body.descrption);
//      } else { 
//      res.send("No description for the car"); } 

 await Car.create(req.body); //once a form is completed it will be redirected to the same page again res.redirect("/cars");

 res.redirect("/cars");
});

app.get("/cars", async (req, res) => {
   const car = await Car.find();
    res.render("all.ejs", {
  car : car,  // since the name is the same it could be ignored by only naming the variable
});
});

app.delete("/cars/:carsId", async (req, res) => {
  const carsId = req.params.carsId;
  await Car.findByIdAndDelete(carsId);
  res.redirect('/cars?msg="record deleted"');
});

app.get("/cars/:carsId/edit", async (req, res) => {
const foundCar = await Car.findById(req.params.carsId);
res.render("edit.ejs", {
  car : foundCar,
   });
});

app.put("/cars/:carsId", async (req, res) => {
   req.body.descrption === req.body;

const carsId = req.params.carsId;
await Car.findByIdAndUpdate(carsId, req.body);

res.redirect(`/cars/${req.params.carsId}`);

});

app.listen(3000, () => {
  console.log('Listening on port 3000');
});
