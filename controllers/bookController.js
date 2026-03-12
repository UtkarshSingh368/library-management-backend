const Book = require("../models/Book");

const createBook = async (req, res, next) => {
  try {
    const {
      bookId,
      title,
      author,
      genre,
      publishedYear,
      isbn,
      availableCopies,
      shelfLocation,
      status
    } = req.body;

    const existingBookId = await Book.findOne({ bookId });
    if (existingBookId) {
      return res.status(400).json({ message: "Book ID already exists" });
    }

    const existingISBN = await Book.findOne({ isbn });
    if (existingISBN) {
      return res.status(400).json({ message: "ISBN already exists" });
    }

    const book = await Book.create({
      bookId,
      title,
      author,
      genre,
      publishedYear,
      isbn,
      availableCopies,
      shelfLocation,
      status
    });

    res.status(201).json({
      message: "Book created successfully",
      data: book
    });
  } catch (error) {
    next(error);
  }
};

const getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });

    res.status(200).json({
      count: books.length,
      data: books
    });
  } catch (error) {
    next(error);
  }
};

const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};

const updateBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (req.body.bookId) {
      const existingBookId = await Book.findOne({ bookId: req.body.bookId });
      if (existingBookId && existingBookId._id.toString() !== req.params.id) {
        return res.status(400).json({ message: "Book ID already exists" });
      }
    }

    if (req.body.isbn) {
      const existingISBN = await Book.findOne({ isbn: req.body.isbn });
      if (existingISBN && existingISBN._id.toString() !== req.params.id) {
        return res.status(400).json({ message: "ISBN already exists" });
      }
    }

    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      message: "Book updated successfully",
      data: updatedBook
    });
  } catch (error) {
    next(error);
  }
};

const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    await Book.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Book deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

const searchBooks = async (req, res, next) => {
  try {
    const { title, author, genre } = req.query;

    const query = {};

    if (title) {
      query.title = { $regex: title, $options: "i" };
    }

    if (author) {
      query.author = { $regex: author, $options: "i" };
    }

    if (genre) {
      query.genre = { $regex: genre, $options: "i" };
    }

    const books = await Book.find(query);

    res.status(200).json({
      count: books.length,
      data: books
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks
};