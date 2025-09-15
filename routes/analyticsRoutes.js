const express = require("express");
const router = express.Router();

const Booking = require("../models/booking");

// Route 1: Total bookings & seats per movie
router.get("/movie-bookings", async (req, res) => {
  try {
    const data = await Booking.aggregate([
      { $group: { _id: "$movieId", totalBookings: { $sum: 1 }, totalSeats: { $sum: "$seats" } } },
      { $sort: { totalSeats: -1 } }
    ]);
    res.status(200).json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Route 2: Booking history per user with movie titles
router.get("/user-bookings", async (req, res) => {
  try {
    const data = await Booking.aggregate([
      {
        $lookup: { from: "movies", localField: "movieId", foreignField: "_id", as: "movie" }
      },
      { $unwind: "$movie" },
      {
        $group: {
          _id: "$userId",
          bookings: { $push: { movieTitle: "$movie.title", seats: "$seats", status: "$status", bookingDate: "$bookingDate" } }
        }
      }
    ]);
    res.status(200).json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Route 3: Users who booked more than 2 times
router.get("/top-users", async (req, res) => {
  try {
    const data = await Booking.aggregate([
      { $group: { _id: "$userId", bookingCount: { $sum: 1 } } },
      { $match: { bookingCount: { $gt: 2 } } }
    ]);
    res.status(200).json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Route 4: Total seats booked per genre
router.get("/genre-wise-bookings", async (req, res) => {
  try {
    const data = await Booking.aggregate([
      { $lookup: { from: "movies", localField: "movieId", foreignField: "_id", as: "movie" } },
      { $unwind: "$movie" },
      { $group: { _id: "$movie.genre", totalSeats: { $sum: "$seats" } } },
      { $sort: { totalSeats: -1 } }
    ]);
    res.status(200).json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Route 5: All active bookings with movie & user details
router.get("/active-bookings", async (req, res) => {
  try {
    const data = await Booking.aggregate([
      { $match: { status: "Booked" } },
      { $lookup: { from: "users", localField: "userId", foreignField: "_id", as: "user" } },
      { $unwind: "$user" },
      { $lookup: { from: "movies", localField: "movieId", foreignField: "_id", as: "movie" } },
      { $unwind: "$movie" },
      {
        $project: {
          _id: 0,
          userName: "$user.name",
          movieTitle: "$movie.title",
          seats: 1,
          bookingDate: 1
        }
      }
    ]);
    res.status(200).json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
