import express from 'express'; // server updated
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv'; // 1. Import dotenv
import booksRoute from './routes/booksRoute.js';
import userRoute from './routes/userRoutes.js';

dotenv.config(); // 2. Load variables

const app = express();
app.use(cors());
app.use(express.json());

app.use('/books', booksRoute);
app.use('/users', userRoute);

// 3. Use process.env to access variables
const PORT = process.env.PORT || 5000;
const mongoURI = process.env.MONGODB_URI;

mongoose.connect(mongoURI)
  .then(() => {
    console.log('App connected to database');
    app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
  })
  .catch((error) => console.log(error));