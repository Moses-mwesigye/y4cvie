const express= require('express');
const router = express.Router();
const chicksRequest = require ('../models/chicksRequest');//importing the model

// Delete chick order
router.post('/delete-chick-order/:id', async (req, res) => {
  try {
    await chicksRequest.findByIdAndDelete(req.params.id);
    res.redirect('/chickorders');
  } catch (error) {
    console.error(error);
    res.status(500).send('Failed to delete chick order.');
  }
});

// DELETE route for AJAX
router.delete('/delete-chick-order/:id', async (req, res) => {
  try {
    await chicksRequest.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Show edit chick order form
router.get('/edit-chick-order/:id', async (req, res) => {
  try {
    const order = await chicksRequest.findById(req.params.id).lean();
    if (!order) return res.status(404).send('Order not found');
    res.render('editChickOrder', { order });
  } catch (error) {
    console.error(error);
    res.status(500).send('Failed to load edit form.');
  }
});

// Handle update chick order
router.post('/edit-chick-order/:id', async (req, res) => {
  try {
    await chicksRequest.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/chickorders');
  } catch (error) {
    console.error(error);
    res.status(500).send('Failed to update chick order.');
  }
});

//show req form
router.get('/chickrequest',(req,res) =>{
    res.render('chickStockReq');//name of the pug file
});

//post to the DB

// Post to the DB and redirect to chick orders page
router.post("/chickrequest", async (req, res) => {
  try {
    console.log(req.body); //Check what's being sent
    const newRequest = new chicksRequest(req.body); // Create new doc
    await newRequest.save(); // Save to DB
    res.redirect("/chickorders"); // Redirect to chick orders page
  } catch (error) {
    console.error(error); //Log actual error
    res.status(400).render("chickStockReq", { error: "Failed to save chick stock." });
  }
});

// Chick orders page
router.get('/chickorders', async (req, res) => {
  try {
    const chickRequests = await chicksRequest.find().lean();
    res.render('chickOrders', { chickRequests });
  } catch (error) {
    console.error(error);
    res.status(500).send('Failed to load chick orders.');
  }
});




// ...existing code...

// Manager dashboard: fetch both tables
const feedsModel = require('../models/feedsModel');
router.get('/manager', async (req, res) => {
  try {
    const chickRequests = await chicksRequest.find().lean();
    const feedRequests = await feedsModel.find().lean();
    res.render('managerdashboard', { chickRequests, feedRequests });
  } catch (error) {
    console.error(error);
    res.status(500).send('Failed to load manager dashboard.');
  }
});

module.exports = router;