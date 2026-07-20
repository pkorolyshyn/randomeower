const cors = require("cors");
const express = require("express");
const { getApiConfiguration } = require("./config/env");
const createRateLimit = require("./middleware/rateLimit");
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler");

const searchGame = require("./routes/random-game/searchGame");
const getMovieDetails = require("./routes/random-movie/getMovieDetails");
const searchMovies = require("./routes/random-movie/searchMovies");
const findRandomRestaurant = require("./routes/random-restaurant/findRandomRestaurant");
const getRestaurantDetails = require("./routes/random-restaurant/getRestaurantDetails");
const searchPhotos = require("./routes/random-restaurant/searchPhotos");
const getSeriesDetails = require("./routes/random-series/getSeriesDetails");
const searchSeries = require("./routes/random-series/searchSeries");
const getWebsite = require("./routes/random-website/getWebsite");
const sendEmail = require("./routes/contact/sendEmail");

const {
  allowedOrigins,
  contactRateLimitMax,
  contactRateLimitWindowMs,
} = getApiConfiguration();
const app = express();

app.set("trust proxy", 1);
app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.length === 0 ||
        allowedOrigins.includes(origin)
      ) {
        callback(null, true);
        return;
      }

      callback(null, false);
    },
  }),
);
app.use(express.json({ limit: "32kb" }));
app.use(createRateLimit());

app.use("/api/findRandomRestaurant", findRandomRestaurant);
app.use("/api/getRestaurantDetails", getRestaurantDetails);
app.use("/api/searchPhotos", searchPhotos);
app.use("/api/searchMovies", searchMovies);
app.use("/api/getMovieDetails", getMovieDetails);
app.use("/api/searchSeries", searchSeries);
app.use("/api/getSeriesDetails", getSeriesDetails);
app.use("/api/getWebsite", getWebsite);
app.use("/api/searchGame", searchGame);
app.use(
  "/api/sendEmail",
  createRateLimit({
    max: contactRateLimitMax,
    windowMs: contactRateLimitWindowMs,
  }),
  sendEmail,
);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
