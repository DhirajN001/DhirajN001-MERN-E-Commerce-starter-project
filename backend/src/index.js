const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const products = require('./routes/products');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/products', products);

const MONGO = process.env.MONGO_URI || 'mongodb://mongo:27017/mern-ecom';
mongoose.connect(MONGO).then(()=> console.log('Mongo connected'))
  .catch(err => console.error(err));

const port = process.env.PORT || 5000;
app.listen(port, ()=> console.log('Backend running on', port));