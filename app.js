const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const path = require("path");
const session = require('express-session');
const expressLayouts = require("express-ejs-layouts");

const roomRoutes = require("./routes/roomRoutes");
const guestRoutes = require("./routes/guestRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const authRoutes = require('./routes/authRoutes');

const app = express();

// =====================
// Middleware
// =====================
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// =====================
// View engine setup
// =====================
app.set("view engine", "ejs");
app.use(expressLayouts);
app.set("layout", "layout");

// =====================
// SESSION (must come BEFORE routes)
// =====================
app.use(session({
    secret: 'your-secret-key',
    resave: false,
    saveUninitialized: false
}));
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});


// =====================
// Active Page Middleware for navbar
// =====================
app.use((req, res, next) => {
    if (req.path === "/") res.locals.activePage = "home";
    else if (req.path.startsWith("/rooms")) res.locals.activePage = "rooms";
    else if (req.path.startsWith("/guests")) res.locals.activePage = "guests";
    else if (req.path.startsWith("/bookings")) res.locals.activePage = "bookings";
    else res.locals.activePage = "";
    next();
});

// =====================
// Auth Middleware
// =====================
const authMiddleware = (req, res, next) => {
    if (req.session.user) next();
    else res.redirect('/auth/login');
};

// =====================
// Routes
// =====================
app.get("/", (req, res) => res.render("index", { title: "Hotel Management System" }));
app.use("/auth", authRoutes);
app.use("/rooms", authMiddleware, roomRoutes);
app.use("/bookings", authMiddleware, bookingRoutes);
app.use("/guests", authMiddleware, guestRoutes);

// =====================
// MongoDB Connection
// =====================
mongoose.connect("mongodb://localhost:27017/hotelDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.log(err));

app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));
