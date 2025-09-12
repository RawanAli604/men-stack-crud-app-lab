const mongoose = require('mongoose')


const carsSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
})

const Car = mongoose.model('Car', carsSchema);
module.exports = Car;
