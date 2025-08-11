const express = require("express");
const router = express.Router();

const { 
    obtenerProductos, 
    obtenerProductoPorId, 
    crearProducto, 
    actualizarProducto, 
    eliminarProducto,
    obtenerProductosDestacados,
    obtenerCategorias
} = require("../controllers/productController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Rutas públicas
router.get("/", obtenerProductos);
router.get("/destacados", obtenerProductosDestacados);
router.get("/categorias", obtenerCategorias);
router.get("/:id", obtenerProductoPorId);

// Rutas protegidas (solo admin)
router.post("/", authMiddleware, adminMiddleware, crearProducto);
router.put("/:id", authMiddleware, adminMiddleware, actualizarProducto);
router.delete("/:id", authMiddleware, adminMiddleware, eliminarProducto);

module.exports = router;
