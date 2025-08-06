const express = require('express')
const router = express.Router()

router.get('/farmerdash', (req,res)=>{
    res.render('farmerDash')
})

router.get('/farmerreg', (req,res)=>{
    res.render('customerReg')
})
router.get('/manager',(req,res)=>{
    res.render('managerdashboard')
})

// Manager login route
router.get('/manager/login', (req, res) => {
  res.render('managerlogin');
});

router.post('/manager/login', async (req, res) => {
  const { username, password } = req.body;
  // Replace with your actual manager credentials or DB lookup
  const MANAGER_USER = 'manager';
  const MANAGER_PASS = 'password123';
  if (username === MANAGER_USER && password === MANAGER_PASS) {
    // Optionally set session/cookie here
    return res.redirect('/manager');
  } else {
    return res.render('managerlogin', { error: 'Invalid credentials' });
  }
});



module.exports = router