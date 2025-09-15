const express = require("express");
const router = express.Router();

const Movie = require("../models/movie");
const User = require("../models/user");
const Booking = require("../models/booking");

// POST /movies
router.post("/movies", async (req, res) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();
    res.status(200).json({ message: "Movie created successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST /users
router.post("/users", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(200).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST /bookings
router.post("/bookings", async (req, res) => {
  try {
    const { userId, movieId } = req.body;
    const userExists = await User.findById(userId);
    const movieExists = await Movie.findById(movieId);

    if (!userExists || !movieExists) {
      return res.status(400).json({ error: "User or Movie does not exist" });
    }

    const booking = new Booking(req.body);
    await booking.save();
    res.status(200).json({ message: "Booking created successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
