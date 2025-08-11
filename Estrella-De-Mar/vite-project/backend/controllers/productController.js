const Product = require('../models/Product');

// Listado con filtros y paginación
const obtenerProductos = async (req, res) => {
  try {
    const { 
      category, 
      brand, 
      minPrice, 
      maxPrice, 
      search, 
      sort = 'createdAt', 
      order = 'desc',
      page = 1,
      limit = 12,
      featured
    } = req.query;

    // Filtros
    const filters = { isActive: true };
    
    if (category) filters.category = category;
    if (brand) filters.brand = new RegExp(brand, 'i');
    if (minPrice || maxPrice) {
      filters.price = {};
      if (minPrice) filters.price.$gte = Number(minPrice);
      if (maxPrice) filters.price.$lte = Number(maxPrice);
    }
    if (search) {
      filters.$or = [
        { name: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
        { tags: new RegExp(search, 'i') }
      ];
    }
    if (featured === 'true') filters.isFeatured = true;

    // Ordenamiento
    const sortOptions = {};
    sortOptions[sort] = order === 'asc' ? 1 : -1;

    // Paginación
    const skip = (page - 1) * limit;
    const productos = await Product.find(filters)
      .sort(sortOptions)
      .skip(skip)
      .limit(Number(limit));

    // Total para paginación
    const total = await Product.countDocuments(filters);

    res.json({
      productos,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / limit),
        totalProducts: total,
        hasNextPage: page < Math.ceil(total / limit),
        hasPrevPage: page > 1
      }
    });

  } catch (error) {
    return next(error);
  }
};

// Detalle por ID
const obtenerProductoPorId = async (req, res, next) => {
  try {
    const { id } = req.params;

    const producto = await Product.findById(id);
    
    if (!producto || !producto.isActive) {
      const err = new Error('Producto no encontrado');
      err.status = 404;
      err.code = 'NOT_FOUND';
      err.publicMessage = 'Producto no encontrado';
      return next(err);
    }

    res.json(producto);

  } catch (error) {
    return next(error);
  }
};

// Crear
const crearProducto = async (req, res, next) => {
  try {
    const { name, description, price, category, images, brand, stock, specifications, tags, isFeatured } = req.body;

    // Requeridos
    if (!name || !description || !price || !category || !images || images.length === 0) {
      const err = new Error('Campos obligatorios faltantes');
      err.status = 400;
      err.code = 'VALIDATION_ERROR';
      err.publicMessage = 'Faltan campos obligatorios: name, description, price, category, images';
      return next(err);
    }

    const nuevoProducto = new Product({
      name,
      description,
      price,
      category,
      images,
      brand,
      stock: stock || 0,
      specifications: specifications || {},
      tags: tags || [],
      isFeatured: isFeatured || false
    });

    const productoGuardado = await nuevoProducto.save();

    res.status(201).json({
      mensaje: 'Producto creado exitosamente',
      producto: productoGuardado
    });

  } catch (error) {
    return next(error);
  }
};

// Actualizar
const actualizarProducto = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const producto = await Product.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!producto) {
      const err = new Error('Producto no encontrado');
      err.status = 404;
      err.code = 'NOT_FOUND';
      err.publicMessage = 'Producto no encontrado';
      return next(err);
    }

    res.json({
      mensaje: 'Producto actualizado exitosamente',
      producto
    });

  } catch (error) {
    return next(error);
  }
};

// Eliminar (soft delete)
const eliminarProducto = async (req, res, next) => {
  try {
    const { id } = req.params;

    const producto = await Product.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    if (!producto) {
      const err = new Error('Producto no encontrado');
      err.status = 404;
      err.code = 'NOT_FOUND';
      err.publicMessage = 'Producto no encontrado';
      return next(err);
    }

    res.json({
      mensaje: 'Producto eliminado exitosamente',
      producto
    });

  } catch (error) {
    return next(error);
  }
};

// Destacados
const obtenerProductosDestacados = async (req, res, next) => {
  try {
    const productos = await Product.find({ 
      isActive: true, 
      isFeatured: true 
    })
    .sort({ createdAt: -1 })
    .limit(8);

    res.json(productos);

  } catch (error) {
    return next(error);
  }
};

// Categorías disponibles
const obtenerCategorias = async (req, res, next) => {
  try {
    const categorias = await Product.distinct('category', { isActive: true });
    res.json(categorias);
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  obtenerProductosDestacados,
  obtenerCategorias
};
