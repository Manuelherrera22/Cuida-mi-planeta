import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@cuidomiplaneta.com' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@cuidomiplaneta.com',
      password: hashedPassword,
      role: 'ADMIN',
      company: 'Cuido Mi Planeta',
      phone: '+34 600 000 000',
      address: 'Calle Sostenible 123',
      city: 'Madrid',
      country: 'España',
      postalCode: '28001'
    }
  });

  // Create test user
  const userPassword = await bcrypt.hash('user123', 12);
  
  const user = await prisma.user.upsert({
    where: { email: 'usuario@test.com' },
    update: {},
    create: {
      name: 'Usuario Test',
      email: 'usuario@test.com',
      password: userPassword,
      role: 'USER',
      company: 'Empresa Test',
      phone: '+34 600 000 001',
      address: 'Calle Test 456',
      city: 'Barcelona',
      country: 'España',
      postalCode: '08001'
    }
  });

  // Create sample products
  const products = [
    {
      name: 'Detergente Biodegradable Multiusos',
      description: 'Detergente concentrado 100% biodegradable, ideal para limpieza general',
      price: 25.99,
      originalPrice: 32.99,
      category: 'limpieza',
      features: JSON.stringify(['Biodegradable en 28 días', 'Concentrado 5x', 'Sin químicos tóxicos', 'Eficacia comprobada']),
      inStock: true,
      stock: 45,
      discount: 21,
      badge: 'Más Vendido',
      sales: 156,
      rating: 4.9,
      reviewCount: 156,
      certifications: JSON.stringify(['ISO 14001', 'EPA Safer Choice', 'Cradle to Cradle']),
      supplier: 'EcoClean Solutions',
      origin: 'España',
      manufacturingDate: '2024-01-15',
      expiryDate: '2026-01-15',
      impact: {
        carbonReduction: 85,
        wasteReduction: 90,
        waterConservation: 70
      }
    },
    {
      name: 'Envases Compostables para Alimentos',
      description: 'Envases resistentes al calor y frío, completamente compostables',
      price: 45.50,
      originalPrice: 55.50,
      category: 'embalajes',
      features: JSON.stringify(['Compostable en 90 días', 'Resistente a líquidos', 'Certificación FDA', 'Diseño personalizable']),
      inStock: true,
      stock: 12,
      discount: 18,
      badge: 'Nuevo',
      sales: 89,
      rating: 4.8,
      reviewCount: 89,
      certifications: JSON.stringify(['OK Compost', 'FDA Approved', 'ASTM D6400']),
      supplier: 'GreenPack Solutions',
      origin: 'España',
      manufacturingDate: '2024-01-10',
      expiryDate: '2025-01-10',
      impact: {
        carbonReduction: 95,
        wasteReduction: 100,
        waterConservation: 60
      }
    },
    {
      name: 'Cubiertos de Bambú Natural',
      description: 'Set completo de cubiertos de bambú, alternativa ecológica al plástico',
      price: 18.99,
      originalPrice: 24.99,
      category: 'utensilios',
      features: JSON.stringify(['100% bambú natural', 'Antibacteriano', 'Lavable y reutilizable', 'Empaque biodegradable']),
      inStock: true,
      stock: 30,
      discount: 24,
      badge: 'Eco Choice',
      sales: 203,
      rating: 4.9,
      reviewCount: 203,
      certifications: JSON.stringify(['FSC Certified', 'BPA Free', 'Food Safe']),
      supplier: 'BambooTech',
      origin: 'España',
      manufacturingDate: '2024-01-05',
      expiryDate: null,
      impact: {
        carbonReduction: 80,
        wasteReduction: 95,
        waterConservation: 85
      }
    }
  ];

  for (const product of products) {
    await prisma.product.create({
      data: product
    });
  }

  console.log('Database seeded successfully!');
  console.log('Admin user: admin@cuidomiplaneta.com / admin123');
  console.log('Test user: usuario@test.com / user123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
