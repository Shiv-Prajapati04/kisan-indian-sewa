const mongoose = require("mongoose");

const CategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [false, "Please add a category name"],
      unique: false,
      trim: true,
    }
  }
  ,{
    timestamps: true,
  }
);

module.exports = mongoose.model("Category", CategorySchema);
