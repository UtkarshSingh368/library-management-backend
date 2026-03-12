const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    bookId: {
      type: String,
      required: [true, "Book ID is required"],
      unique: true,
      trim: true
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true
    },
    author: {
      type: String,
      required: [true, "Author is required"],
      trim: true
    },
    genre: {
      type: String,
      required: [true, "Genre is required"],
      trim: true
    },
    publishedYear: {
      type: Number,
      required: [true, "Published year is required"]
    },
    isbn: {
      type: String,
      required: [true, "ISBN is required"],
      unique: true,
      trim: true
    },
    availableCopies: {
      type: Number,
      required: [true, "Available copies is required"],
      min: [0, "Available copies cannot be negative"]
    },
    shelfLocation: {
      type: String,
      required: [true, "Shelf location is required"],
      trim: true
    },
    status: {
      type: String,
      enum: ["Available", "Issued"],
      default: "Available"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Book", bookSchema);