const express = require("express");
const router = express.Router();

const productRoutes = require("./productRoutes");
const userRoutes = require("./userRoutes");
const uploadRoutes = require("./uploadRoutes");

router.use("/productos", productRoutes);
router.use("/usuarios", userRoutes);
router.use("/upload", uploadRoutes);

module.exports = router;
