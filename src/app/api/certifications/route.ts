// API Routes for Certifications
import { NextRequest, NextResponse } from 'next/server';

// Mock data - In production, this would come from a real database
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
    assessment: {
      phase: 'completed',
      steps: [
        { step: 1, name: 'Evaluación Inicial', status: 'completed', date: '2024-01-01' },
        { step: 2, name: 'Plan de Mejora', status: 'completed', date: '2024-01-05' },
        { step: 3, name: 'Implementación', status: 'completed', date: '2024-01-10' },
        { step: 4, name: 'Certificación', status: 'completed', date: '2024-01-15' }
      ]
    },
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
    assessment: {
      phase: 'implementation',
      steps: [
        { step: 1, name: 'Evaluación Inicial', status: 'completed', date: '2024-02-01' },
        { step: 2, name: 'Plan de Mejora', status: 'completed', date: '2024-02-05' },
        { step: 3, name: 'Implementación', status: 'in-progress', date: '2024-02-10' },
        { step: 4, name: 'Certificación', status: 'pending', date: null }
      ]
    },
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
    assessment: {
      phase: 'completed',
      steps: [
        { step: 1, name: 'Evaluación Inicial', status: 'completed', date: '2024-01-05' },
        { step: 2, name: 'Plan de Mejora', status: 'completed', date: '2024-01-10' },
        { step: 3, name: 'Implementación', status: 'completed', date: '2024-01-15' },
        { step: 4, name: 'Certificación', status: 'completed', date: '2024-01-20' }
      ]
    },
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20'
  },
  {
    id: 4,
    companyId: 4,
    companyName: 'Clean Energy Corp',
    type: 'Sello Verde',
    status: 'pending',
    issuedDate: null,
    expiryDate: null,
    score: 0,
    criteria: {
      environmentalImpact: 0,
      productSustainability: 0,
      processEfficiency: 0,
      compliance: 0
    },
    auditor: null,
    certificateNumber: null,
    qrCode: null,
    documents: [],
    assessment: {
      phase: 'evaluation',
      steps: [
        { step: 1, name: 'Evaluación Inicial', status: 'in-progress', date: '2024-02-15' },
        { step: 2, name: 'Plan de Mejora', status: 'pending', date: null },
        { step: 3, name: 'Implementación', status: 'pending', date: null },
        { step: 4, name: 'Certificación', status: 'pending', date: null }
      ]
    },
    createdAt: '2024-02-15',
    updatedAt: '2024-02-15'
  }
];

// Certifications API
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const companyId = searchParams.get('companyId');
  const type = searchParams.get('type');
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');

  let filteredCertifications = [...certifications];

  // Filter by status
  if (status) {
    filteredCertifications = filteredCertifications.filter(c => c.status === status);
  }

  // Filter by company
  if (companyId) {
    filteredCertifications = filteredCertifications.filter(c => c.companyId === parseInt(companyId));
  }

  // Filter by type
  if (type) {
    filteredCertifications = filteredCertifications.filter(c => c.type === type);
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedCertifications = filteredCertifications.slice(startIndex, endIndex);

  return NextResponse.json({
    certifications: paginatedCertifications,
    pagination: {
      page,
      limit,
      total: filteredCertifications.length,
      totalPages: Math.ceil(filteredCertifications.length / limit)
    },
    filters: {
      status,
      companyId,
      type
    }
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['companyId', 'type'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Campo requerido: ${field}` },
          { status: 400 }
        );
      }
    }

    // Create new certification
    const newCertification = {
      id: certifications.length + 1,
      companyId: parseInt(body.companyId),
      companyName: body.companyName || 'Empresa',
      type: body.type,
      status: 'pending',
      issuedDate: null,
      expiryDate: null,
      score: 0,
      criteria: {
        environmentalImpact: 0,
        productSustainability: 0,
        processEfficiency: 0,
        compliance: 0
      },
      auditor: null,
      certificateNumber: null,
      qrCode: null,
      documents: [],
      assessment: {
        phase: 'evaluation',
        steps: [
          { step: 1, name: 'Evaluación Inicial', status: 'pending', date: null },
          { step: 2, name: 'Plan de Mejora', status: 'pending', date: null },
          { step: 3, name: 'Implementación', status: 'pending', date: null },
          { step: 4, name: 'Certificación', status: 'pending', date: null }
        ]
      },
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    certifications.push(newCertification);

    return NextResponse.json({
      message: 'Certificación iniciada exitosamente',
      certification: newCertification
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

// Update certification
export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get('id') || '0');
    
    if (!id) {
      return NextResponse.json(
        { error: 'ID de certificación requerido' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const certificationIndex = certifications.findIndex(c => c.id === id);
    
    if (certificationIndex === -1) {
      return NextResponse.json(
        { error: 'Certificación no encontrada' },
        { status: 404 }
      );
    }

    // Update certification
    certifications[certificationIndex] = {
      ...certifications[certificationIndex],
      ...body,
      id: certifications[certificationIndex].id, // Preserve ID
      updatedAt: new Date().toISOString().split('T')[0]
    };

    return NextResponse.json({
      message: 'Certificación actualizada exitosamente',
      certification: certifications[certificationIndex]
    });

  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

// Delete certification
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get('id') || '0');
    
    if (!id) {
      return NextResponse.json(
        { error: 'ID de certificación requerido' },
        { status: 400 }
      );
    }

    const certificationIndex = certifications.findIndex(c => c.id === id);
    
    if (certificationIndex === -1) {
      return NextResponse.json(
        { error: 'Certificación no encontrada' },
        { status: 404 }
      );
    }

    const deletedCertification = certifications.splice(certificationIndex, 1)[0];

    return NextResponse.json({
      message: 'Certificación eliminada exitosamente',
      certification: deletedCertification
    });

  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

