const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// sample seed route (GET /api/products/seed)
router.get('/seed', async (req, res)=>{
  const count = await Product.countDocuments();
  if(count === 0){
    await Product.create([
      {name:'T‑Shirt', description:'100% cotton', price:299, image:'/img/tshirt.jpg'},
      {name:'Sneakers', description:'Running shoes', price:2499, image:'/img/sneakers.jpg'}
    ]);
  }
  res.json(await Product.find());
});

router.get('/', async (req,res)=>{
  const prods = await Product.find();
  res.json(prods);
});

module.exports = router;