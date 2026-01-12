const mongoose = require('mongoose')

const dessertSchema = new mongoose.Schema({
  dessert: { type: String, required: true },
  description: { type: String, required: true },
  isAvailable: Boolean,
  image: String
})

const Dessert = mongoose.model('Dessert', dessertSchema)
module.exports = Dessert