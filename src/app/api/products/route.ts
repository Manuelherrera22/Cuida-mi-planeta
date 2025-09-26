// API Routes for Products and Certifications
import { NextRequest, NextResponse } from 'next/server';

// Mock data - In production, this would come from a real database
const products = [
  {
    id: 1,
    name: 'Detergente Biodegradable Multiusos',
    category: 'limpieza',
    price: 25.99,
    originalPrice: 32.99,
    rating: 4.9,
    reviews: 156,
    description: 'Detergente concentrado 100% biodegradable, ideal para limpieza general',
    features: ['Biodegradable en 28 días', 'Concentrado 5x', 'Sin químicos tóxicos', 'Eficacia comprobada'],
    inStock: true,
    stock: 45,
    discount: 21,
    badge: 'Más Vendido',
    sales: 156,
    impact: {
      carbonReduction: 85,
      wasteReduction: 90,
      waterConservation: 70
    },
    certifications: ['ISO 14001', 'EPA Safer Choice', 'Cradle to Cradle'],
    supplier: 'EcoClean Solutions',
    origin: 'España',
    manufacturingDate: '2024-01-15',
    expiryDate: '2026-01-15'
  },
  {
    id: 2,
    name: 'Envases Compostables para Alimentos',
    category: 'embalajes',
    price: 45.50,
    originalPrice: 55.50,
    rating: 4.8,
    reviews: 89,
    description: 'Envases resistentes al calor y frío, completamente compostables',
    features: ['Compostable en 90 días', 'Resistente a líquidos', 'Certificación FDA', 'Diseño personalizable'],
    inStock: true,
    stock: 12,
    discount: 18,
    badge: 'Nuevo',
    sales: 89,
    impact: {
      carbonReduction: 95,
      wasteReduction: 100,
      waterConservation: 60
    },
    certifications: ['OK Compost', 'ASTM D6400', 'EN 13432'],
    supplier: 'BioPack Industries',
    origin: 'Alemania',
    manufacturingDate: '2024-02-01',
    expiryDate: '2025-02-01'
  },
  {
    id: 3,
    name: 'Cubiertos de Bambú Natural',
    category: 'utensilios',
    price: 18.99,
    originalPrice: 24.99,
    rating: 4.9,
    reviews: 203,
    description: 'Set completo de cubiertos de bambú, alternativa ecológica al plástico',
    features: ['100% bambú natural', 'Antibacteriano', 'Lavable y reutilizable', 'Empaque biodegradable'],
    inStock: true,
    stock: 78,
    discount: 24,
    badge: 'Eco Choice',
    sales: 203,
    impact: {
      carbonReduction: 80,
      wasteReduction: 100,
      waterConservation: 85
    },
    certifications: ['FSC Certified', 'FDA Approved', 'BPA Free'],
    supplier: 'BambooTech',
    origin: 'China',
    manufacturingDate: '2024-01-20',
    expiryDate: '2026-01-20'
  },
  {
    id: 4,
    name: 'Papel Reciclado Oficina',
    category: 'papeleria',
    price: 12.99,
    originalPrice: 16.99,
    rating: 4.7,
    reviews: 67,
    description: 'Papel de oficina 100% reciclado, blanco brillante',
    features: ['100% papel reciclado', 'Blanco brillante', 'Compatible con impresoras', 'Empaque mínimo'],
    inStock: true,
    stock: 5,
    discount: 24,
    badge: 'Sostenible',
    sales: 67,
    impact: {
      carbonReduction: 75,
      wasteReduction: 90,
      waterConservation: 80
    },
    certifications: ['FSC Recycled', 'PEFC', 'Blue Angel'],
    supplier: 'GreenPaper Co',
    origin: 'Suecia',
    manufacturingDate: '2024-01-10',
    expiryDate: '2025-01-10'
  }
];

const companies = [
  {
    id: 1,
    name: 'EcoCorp Solutions',
    industry: 'Manufactura',
    status: 'certified',
    certificationDate: '2024-01-15',
    certificationExpiry: '2025-01-15',
    impact: {
      wasteReduction: 90,
      carbonReduction: 85,
      waterConservation: 80,
      energyEfficiency: 75
    },
    products: 25,
    revenue: 12450,
    employees: 150,
    location: 'Madrid, España',
    contact: {
      email: 'contacto@ecocorp.com',
      phone: '+34 91 123 4567',
      website: 'www.ecocorp.com'
    },
    certifications: ['Sello Verde', 'ISO 14001', 'ISO 9001'],
    sustainabilityGoals: [
      'Reducir residuos en 95% para 2025',
      'Energía 100% renovable para 2026',
      'Carbono neutral para 2027'
    ]
  },
  {
    id: 2,
    name: 'GreenTech Industries',
    industry: 'Tecnología',
    status: 'in-progress',
    certificationDate: '2024-02-01',
    certificationExpiry: '2025-02-01',
    impact: {
      wasteReduction: 75,
      carbonReduction: 80,
      waterConservation: 70,
      energyEfficiency: 85
    },
    products: 18,
    revenue: 8920,
    employees: 85,
    location: 'Barcelona, España',
    contact: {
      email: 'info@greentech.es',
      phone: '+34 93 987 6543',
      website: 'www.greentech.es'
    },
    certifications: ['Sello Verde (En Proceso)'],
    sustainabilityGoals: [
      'Implementar productos 100% biodegradables',
      'Reducir emisiones en 90%',
      'Certificación completa en 6 meses'
    ]
  },
  {
    id: 3,
    name: 'Sustainable Foods',
    industry: 'Alimentación',
    status: 'certified',
    certificationDate: '2024-01-20',
    certificationExpiry: '2025-01-20',
    impact: {
      wasteReduction: 95,
      carbonReduction: 90,
      waterConservation: 85,
      energyEfficiency: 80
    },
    products: 32,
    revenue: 15680,
    employees: 200,
    location: 'Valencia, España',
    contact: {
      email: 'sostenibilidad@sustainablefoods.es',
      phone: '+34 96 555 1234',
      website: 'www.sustainablefoods.es'
    },
    certifications: ['Sello Verde', 'ISO 14001', 'BRC Food Safety'],
    sustainabilityGoals: [
      'Packaging 100% compostable',
      'Cero residuos a vertedero',
      'Cadena de suministro sostenible'
    ]
  }
];

const certifications = [
  {
    id: 1,
    companyId: 1,
    companyName: 'EcoCorp Solutions',
    type: 'Sello Verde',
    status: 'active',
    issuedDate: '2024-01-15',
    expiryDate: '2025-01-15',
    score: 92,
    criteria: {
      environmentalImpact: 90,
      productSustainability: 95,
      processEfficiency: 88,
      compliance: 95
    },
    auditor: 'Dr. María González',
    certificateNumber: 'SV-2024-001',
    qrCode: 'https://cuidomplaneta.com/verify/SV-2024-001'
  },
  {
    id: 2,
    companyId: 2,
    companyName: 'GreenTech Industries',
    type: 'Sello Verde',
    status: 'in-progress',
    issuedDate: null,
    expiryDate: '2025-02-01',
    score: 78,
    criteria: {
      environmentalImpact: 75,
      productSustainability: 80,
      processEfficiency: 75,
      compliance: 82
    },
    auditor: 'Ing. Carlos Rodríguez',
    certificateNumber: null,
    qrCode: null
  },
  {
    id: 3,
    companyId: 3,
    companyName: 'Sustainable Foods',
    type: 'Sello Verde',
    status: 'active',
    issuedDate: '2024-01-20',
    expiryDate: '2025-01-20',
    score: 96,
    criteria: {
      environmentalImpact: 95,
      productSustainability: 98,
      processEfficiency: 94,
      compliance: 97
    },
    auditor: 'Dra. Ana Martínez',
    certificateNumber: 'SV-2024-003',
    qrCode: 'https://cuidomplaneta.com/verify/SV-2024-003'
  }
];

// Products API
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const search = searchParams.get('search');
  const sortBy = searchParams.get('sortBy');
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');

  let filteredProducts = [...products];

  // Filter by category
  if (category && category !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }

  // Search filter
  if (search) {
    const searchLower = search.toLowerCase();
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(searchLower) ||
      p.description.toLowerCase().includes(searchLower) ||
      p.features.some(f => f.toLowerCase().includes(searchLower))
    );
  }

  // Sort products
  switch (sortBy) {
    case 'price-low':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      filteredProducts.sort((a, b) => new Date(b.manufacturingDate).getTime() - new Date(a.manufacturingDate).getTime());
      break;
    default:
      filteredProducts.sort((a, b) => b.sales - a.sales); // Popular by default
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  return NextResponse.json({
    products: paginatedProducts,
    pagination: {
      page,
      limit,
      total: filteredProducts.length,
      totalPages: Math.ceil(filteredProducts.length / limit)
    },
    filters: {
      category,
      search,
      sortBy
    }
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['name', 'category', 'price', 'description'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Campo requerido: ${field}` },
          { status: 400 }
        );
      }
    }

    // Create new product
    const newProduct = {
      id: products.length + 1,
      name: body.name,
      category: body.category,
      price: parseFloat(body.price),
      originalPrice: body.originalPrice ? parseFloat(body.originalPrice) : parseFloat(body.price),
      rating: 0,
      reviews: 0,
      description: body.description,
      features: body.features || [],
      inStock: body.inStock !== false,
      stock: parseInt(body.stock) || 0,
      discount: body.discount || 0,
      badge: body.badge || null,
      sales: 0,
      impact: body.impact || {
        carbonReduction: 0,
        wasteReduction: 0,
        waterConservation: 0
      },
      certifications: body.certifications || [],
      supplier: body.supplier || 'Cuido Mi Planeta',
      origin: body.origin || 'España',
      manufacturingDate: body.manufacturingDate || new Date().toISOString().split('T')[0],
      expiryDate: body.expiryDate || null
    };

    products.push(newProduct);

    return NextResponse.json({
      message: 'Producto creado exitosamente',
      product: newProduct
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

// Get single product
export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get('id') || '0');
    
    if (!id) {
      return NextResponse.json(
        { error: 'ID de producto requerido' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const productIndex = products.findIndex(p => p.id === id);
    
    if (productIndex === -1) {
      return NextResponse.json(
        { error: 'Producto no encontrado' },
        { status: 404 }
      );
    }

    // Update product
    products[productIndex] = {
      ...products[productIndex],
      ...body,
      id: products[productIndex].id // Preserve ID
    };

    return NextResponse.json({
      message: 'Producto actualizado exitosamente',
      product: products[productIndex]
    });

  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

// Delete product
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get('id') || '0');
    
    if (!id) {
      return NextResponse.json(
        { error: 'ID de producto requerido' },
        { status: 400 }
      );
    }

    const productIndex = products.findIndex(p => p.id === id);
    
    if (productIndex === -1) {
      return NextResponse.json(
        { error: 'Producto no encontrado' },
        { status: 404 }
      );
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    return NextResponse.json({
      message: 'Producto eliminado exitosamente',
      product: deletedProduct
    });

  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

