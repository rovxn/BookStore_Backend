import { Book } from '../models/bookModel.js';

export const getBooks = async (req, res) => {
  try {
    const books = await Book.find({ user: req.user.id });
    res.status(200).json({ count: books.length, data: books });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

export const getBook = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findOne({ _id: id, user: req.user.id });
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.status(200).json(book);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

export const createBook = async (req, res) => {
  try {
    const { title, author, publishYear } = req.body;

    if (!title || !author || !publishYear) {
      return res.status(400).send({
        message: 'Send all required fields: title, author, publishYear',
      });
    }

    const newBook = await Book.create({
      title,
      author,
      publishYear,
      user: req.user.id,
    });
    res.status(201).send(newBook);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Book.findOneAndUpdate(
      { _id: id, user: req.user.id },
      req.body
    );
    if (!result) return res.status(404).json({ message: 'Book not found' });
    res.status(200).send({ message: 'Book updated successfully' });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Book.findOneAndDelete({ _id: id, user: req.user.id });
    if (!result) return res.status(404).json({ message: 'Book not found' });
    res.status(200).send({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};