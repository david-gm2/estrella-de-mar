const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

const Product = require('../models/Product');
const User = require('../models/User');
const connectDB = require('../config/database');

// Usuario admin por defecto
const adminUser = {
  email: process.env.ADMIN_EMAIL || 'admin@estrellademar.com',
  password: process.env.ADMIN_PASSWORD || 'admin123',
  rol: 'admin'
};

const productosIniciales = [
  {
    name: "Vela Aromanza",
    description: "Hecha con esencias florales para abrir el corazón. Perfecta para rituales de amor y armonía.",
    price: 2299,
    category: "velas",
    images: ["https://res.cloudinary.com/digete28l/image/upload/v1/estrella-de-mar/products/vela-aromanza.webp"],
    brand: "Estrella de Mar",
    stock: 25,
    isFeatured: true,
    tags: ["amor", "armonía", "esencias florales", "ritual"],
    specifications: {
      size: "Mediana",
      color: "Rosa",
      material: "Cera de soja",
      weight: "200g",
      dimensions: "8cm x 6cm"
    },
    seo: {
      metaTitle: "Vela Aromanza - Estrella de Mar",
      metaDescription: "Vela aromática con esencias florales para rituales de amor"
    }
  },
  {
    name: "Sahumerio de Palo Santo",
    description: "Purifica y renueva tu energía. Ideal para limpiezas espirituales y meditación.",
    price: 2499,
    category: "sahumerios",
    images: ["https://res.cloudinary.com/digete28l/image/upload/v1/estrella-de-mar/products/palo-santo.jpg"],
    brand: "Estrella de Mar",
    stock: 40,
    isFeatured: true,
    tags: ["purificación", "energía", "limpieza espiritual", "meditación"],
    specifications: {
      size: "Grande",
      color: "Natural",
      material: "Madera de Palo Santo",
      weight: "50g",
      dimensions: "10cm x 2cm"
    },
    seo: {
      metaTitle: "Sahumerio de Palo Santo - Estrella de Mar",
      metaDescription: "Sahumerio de palo santo para purificación y limpieza espiritual"
    }
  },
  {
    name: "Difusor de Lavanda",
    description: "Relajación en cada rincón. Perfecto para crear ambientes de calma y tranquilidad.",
    price: 1499,
    category: "difusores",
    images: ["https://res.cloudinary.com/digete28l/image/upload/v1/estrella-de-mar/products/difusor-lavanda.jpg"],
    brand: "Estrella de Mar",
    stock: 30,
    isFeatured: true,
    tags: ["relajación", "calma", "lavanda", "tranquilidad"],
    specifications: {
      size: "Pequeña",
      color: "Violeta",
      material: "Cerámica",
      weight: "150g",
      dimensions: "6cm x 6cm x 8cm"
    },
    seo: {
      metaTitle: "Difusor de Lavanda - Estrella de Mar",
      metaDescription: "Difusor aromático de lavanda para relajación y tranquilidad"
    }
  },
  {
    name: "Atrapasueños",
    description: "Protección espiritual y armonía. Tradición ancestral para filtrar los sueños.",
    price: 1199,
    category: "santeria",
    images: ["https://res.cloudinary.com/digete28l/image/upload/v1/estrella-de-mar/products/atrapa-suenos.jpeg"],
    brand: "Estrella de Mar",
    stock: 15,
    isFeatured: true,
    tags: ["protección", "sueños", "ancestral", "armonía"],
    specifications: {
      size: "Mediano",
      color: "Multicolor",
      material: "Madera y plumas",
      weight: "100g",
      dimensions: "15cm diámetro"
    },
    seo: {
      metaTitle: "Atrapasueños - Estrella de Mar",
      metaDescription: "Atrapasueños tradicional para protección espiritual"
    }
  },
  {
    name: "Vela Blanca Ritual",
    description: "Vela especial para rituales de limpieza y protección. Energía pura y neutral.",
    price: 1899,
    category: "velas",
    images: ["https://res.cloudinary.com/digete28l/image/upload/v1/estrella-de-mar/products/defaultImg.png"],
    brand: "Estrella de Mar",
    stock: 35,
    isFeatured: false,
    tags: ["ritual", "limpieza", "protección", "energía"],
    specifications: {
      size: "Grande",
      color: "Blanco",
      material: "Cera de abeja",
      weight: "300g",
      dimensions: "10cm x 8cm"
    },
    seo: {
      metaTitle: "Vela Blanca Ritual - Estrella de Mar",
      metaDescription: "Vela blanca especial para rituales de limpieza y protección"
    }
  },
  {
    name: "Sahumerio de Ruda",
    description: "Protección contra envidias y malas energías. Tradición popular argentina.",
    price: 1999,
    category: "sahumerios",
    images: ["https://res.cloudinary.com/digete28l/image/upload/v1/estrella-de-mar/products/defaultImg.png"],
    brand: "Estrella de Mar",
    stock: 20,
    isFeatured: false,
    tags: ["protección", "ruda", "envidias", "tradición"],
    specifications: {
      size: "Mediano",
      color: "Verde",
      material: "Hojas de ruda",
      weight: "30g",
      dimensions: "8cm x 1.5cm"
    },
    seo: {
      metaTitle: "Sahumerio de Ruda - Estrella de Mar",
      metaDescription: "Sahumerio de ruda para protección contra envidias"
    }
  },
  {
    name: "Difusor de Eucalipto",
    description: "Purifica el ambiente y despeja las vías respiratorias. Ideal para espacios cerrados.",
    price: 1699,
    category: "difusores",
    images: ["https://res.cloudinary.com/digete28l/image/upload/v1/estrella-de-mar/products/defaultImg.png"],
    brand: "Estrella de Mar",
    stock: 25,
    isFeatured: false,
    tags: ["purificación", "eucalipto", "respiratorias", "ambientes"],
    specifications: {
      size: "Mediano",
      color: "Verde",
      material: "Vidrio",
      weight: "200g",
      dimensions: "7cm x 7cm x 10cm"
    },
    seo: {
      metaTitle: "Difusor de Eucalipto - Estrella de Mar",
      metaDescription: "Difusor de eucalipto para purificar el ambiente"
    }
  },
  {
    name: "Amuleto de Protección",
    description: "Protección personal contra energías negativas. Diseño tradicional con materiales naturales.",
    price: 899,
    category: "santeria",
    images: ["https://res.cloudinary.com/digete28l/image/upload/v1/estrella-de-mar/products/defaultImg.png"],
    brand: "Estrella de Mar",
    stock: 12,
    isFeatured: false,
    tags: ["amuleto", "protección", "personal", "energías negativas"],
    specifications: {
      size: "Pequeño",
      color: "Negro",
      material: "Piedras y metales",
      weight: "25g",
      dimensions: "3cm x 2cm"
    },
    seo: {
      metaTitle: "Amuleto de Protección - Estrella de Mar",
      metaDescription: "Amuleto tradicional para protección personal"
    }
  }
];

const seedDatabase = async () => {
  try {
    console.log('Iniciando seed de base de datos');
    
    // Conexión
    await connectDB();
    
    // Limpiar colecciones
    await Product.collection.drop().catch(() => {
      console.log('Colección productos no existía, se creará nueva');
    });
    
    await User.collection.drop().catch(() => {
      console.log('Colección usuarios no existía, se creará nueva');
    });
    
    console.log('Colecciones listas');
    
    // Crear usuario admin
    console.log('\nCreando usuario administrador');
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(adminUser.password, saltRounds);
    
    const admin = new User({
      email: adminUser.email,
      password: hashedPassword,
      rol: adminUser.rol
    });
    
    await admin.save();
    console.log(`Usuario admin creado: ${adminUser.email}`);
    console.log(`Password admin: ${adminUser.password}`);
    
    // Insertar productos
    console.log('\nInsertando productos');
    const productosInsertados = [];
    
    for (const productData of productosIniciales) {
      try {
        const producto = new Product(productData);
        const productoGuardado = await producto.save();
        productosInsertados.push(productoGuardado);
        console.log(`Insertado: ${producto.name}`);
      } catch (error) {
        console.error(`Error insertando ${productData.name}:`, error.message);
      }
    }
    
    console.log(`\n${productosInsertados.length} productos insertados`);
    
    // Resumen
    const resumen = await Product.aggregate([
      { $group: { _id: '$category', cantidad: { $sum: 1 } } }
    ]);
    
    console.log('\nResumen por categorías:');
    resumen.forEach(cat => {
      console.log(`   ${cat._id}: ${cat.cantidad} productos`);
    });
    
    console.log('\nSeed finalizado');
    console.log('\nCredenciales de admin:');
    console.log(`   Email: ${adminUser.email}`);
    console.log(`   Password: ${adminUser.password}`);
    
  } catch (error) {
    console.error('Error durante el seed:', error);
  } finally {
    // Cerrar conexión
    await mongoose.connection.close();
    console.log('Conexión cerrada');
    process.exit(0);
  }
};

// Ejecutar si se llama directamente
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase; 