// API Routes for Companies and Certifications
import { NextRequest, NextResponse } from 'next/server';

// Mock data - In production, this would come from a real database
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
    ],
    createdAt: '2023-12-01',
    updatedAt: '2024-01-15'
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
    ],
    createdAt: '2024-01-15',
    updatedAt: '2024-02-01'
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
    ],
    createdAt: '2023-11-20',
    updatedAt: '2024-01-20'
  },
  {
    id: 4,
    name: 'Clean Energy Corp',
    industry: 'Energía',
    status: 'pending',
    certificationDate: null,
    certificationExpiry: null,
    impact: {
      wasteReduction: 60,
      carbonReduction: 70,
      waterConservation: 65,
      energyEfficiency: 90
    },
    products: 12,
    revenue: 5230,
    employees: 45,
    location: 'Sevilla, España',
    contact: {
      email: 'info@cleanenergy.es',
      phone: '+34 95 444 7890',
      website: 'www.cleanenergy.es'
    },
    certifications: [],
    sustainabilityGoals: [
      'Transición a energía 100% renovable',
      'Reducir huella de carbono en 80%',
      'Certificación Sello Verde'
    ],
    createdAt: '2024-01-10',
    updatedAt: '2024-01-10'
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
    qrCode: 'https://cuidomplaneta.com/verify/SV-2024-001',
    documents: [
      {
        name: 'Certificado Sello Verde',
        url: '/certificates/SV-2024-001.pdf',
        type: 'certificate'
      },
      {
        name: 'Informe de Auditoría',
        url: '/reports/audit-SV-2024-001.pdf',
        type: 'audit-report'
      }
    ],
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15'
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
    qrCode: null,
    documents: [
      {
        name: 'Evaluación Inicial',
        url: '/reports/evaluation-GT-2024.pdf',
        type: 'evaluation'
      }
    ],
    createdAt: '2024-02-01',
    updatedAt: '2024-02-01'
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
    qrCode: 'https://cuidomplaneta.com/verify/SV-2024-003',
    documents: [
      {
        name: 'Certificado Sello Verde',
        url: '/certificates/SV-2024-003.pdf',
        type: 'certificate'
      },
      {
        name: 'Informe de Auditoría',
        url: '/reports/audit-SV-2024-003.pdf',
        type: 'audit-report'
      }
    ],
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20'
  }
];

// Companies API
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const industry = searchParams.get('industry');
  const search = searchParams.get('search');
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');

  let filteredCompanies = [...companies];

  // Filter by status
  if (status) {
    filteredCompanies = filteredCompanies.filter(c => c.status === status);
  }

  // Filter by industry
  if (industry) {
    filteredCompanies = filteredCompanies.filter(c => c.industry === industry);
  }

  // Search filter
  if (search) {
    const searchLower = search.toLowerCase();
    filteredCompanies = filteredCompanies.filter(c => 
      c.name.toLowerCase().includes(searchLower) ||
      c.industry.toLowerCase().includes(searchLower) ||
      c.location.toLowerCase().includes(searchLower)
    );
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedCompanies = filteredCompanies.slice(startIndex, endIndex);

  return NextResponse.json({
    companies: paginatedCompanies,
    pagination: {
      page,
      limit,
      total: filteredCompanies.length,
      totalPages: Math.ceil(filteredCompanies.length / limit)
    },
    filters: {
      status,
      industry,
      search
    }
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['name', 'industry', 'contact'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Campo requerido: ${field}` },
          { status: 400 }
        );
      }
    }

    // Create new company
    const newCompany = {
      id: companies.length + 1,
      name: body.name,
      industry: body.industry,
      status: 'pending',
      certificationDate: null,
      certificationExpiry: null,
      impact: {
        wasteReduction: 0,
        carbonReduction: 0,
        waterConservation: 0,
        energyEfficiency: 0
      },
      products: 0,
      revenue: 0,
      employees: body.employees || 0,
      location: body.location || '',
      contact: body.contact,
      certifications: [],
      sustainabilityGoals: body.sustainabilityGoals || [],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    companies.push(newCompany);

    return NextResponse.json({
      message: 'Empresa registrada exitosamente',
      company: newCompany
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

// Get single company
export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get('id') || '0');
    
    if (!id) {
      return NextResponse.json(
        { error: 'ID de empresa requerido' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const companyIndex = companies.findIndex(c => c.id === id);
    
    if (companyIndex === -1) {
      return NextResponse.json(
        { error: 'Empresa no encontrada' },
        { status: 404 }
      );
    }

    // Update company
    companies[companyIndex] = {
      ...companies[companyIndex],
      ...body,
      id: companies[companyIndex].id, // Preserve ID
      updatedAt: new Date().toISOString().split('T')[0]
    };

    return NextResponse.json({
      message: 'Empresa actualizada exitosamente',
      company: companies[companyIndex]
    });

  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

// Delete company
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get('id') || '0');
    
    if (!id) {
      return NextResponse.json(
        { error: 'ID de empresa requerido' },
        { status: 400 }
      );
    }

    const companyIndex = companies.findIndex(c => c.id === id);
    
    if (companyIndex === -1) {
      return NextResponse.json(
        { error: 'Empresa no encontrada' },
        { status: 404 }
      );
    }

    const deletedCompany = companies.splice(companyIndex, 1)[0];

    return NextResponse.json({
      message: 'Empresa eliminada exitosamente',
      company: deletedCompany
    });

  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

