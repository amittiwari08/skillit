const express = require("express");

const {
  signupUser,
  loginUser,
  getMe,
  onboardingUser,
  fakePayment,
  dashboardData,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/signup", signupUser);
router.post("/login", loginUser);

router.get("/me", protect, getMe);

router.post("/onboarding", protect, onboardingUser);

router.post("/payment", protect, fakePayment);

router.get("/dashboard", protect, dashboardData);

module.exports = router;