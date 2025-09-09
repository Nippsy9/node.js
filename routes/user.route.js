const express = require('express');
const router = express.Router();
const { getSignup, postRegister, getSignin, postLogin, getDashboard } = require('../controllers/user.controller');



router.get("/signup", getSignup);
router.post("/register", postRegister);
router.get("/signin", getSignin);
router.post("/signin", postLogin);
router.get("/dashboard", getDashboard);

module.exports = router;

// router.get("signup", (req, res) => {
//     res.render('signup');
// });

// router.post("/register", (req, res) => {
//     console.log(req.body);
//     let newCustomer = new customerModel(req.body);
//     newCustomer.save()
//         .then(() => {
//             res.redirect("/dashboard");
//         })
//         .catch((err) => {
//             console.log("Error registring customer:", err);
//         });
// });
