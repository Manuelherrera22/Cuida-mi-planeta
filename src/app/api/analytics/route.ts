// API Routes for Analytics and Statistics
import { NextRequest, NextResponse } from 'next/server';

// Mock analytics data - In production, this would come from a real database
const analyticsData = {
  overview: {
    totalCompanies: 156,
    certifiedCompanies: 89,
    pendingCertifications: 34,
    inProgressCertifications: 33,
    totalProducts: 1247,
    totalRevenue: 45230,
    averageImpact: 85,
    monthlyGrowth: 12
  },
  trends: {
    monthly: [
      { month: 'Ene', companies: 12, certifications: 8, revenue: 8500 },
      { month: 'Feb', companies: 18, certifications: 12, revenue: 12300 },
      { month: 'Mar', companies: 25, certifications: 18, revenue: 15600 },
      { month: 'Abr', companies: 32, certifications: 24, revenue: 18900 },
      { month: 'May', companies: 28, certifications: 20, revenue: 17200 },
      { month: 'Jun', companies: 35, certifications: 28, revenue: 22100 }
    ],
    yearly: [
      { year: 2021, companies: 45, certifications: 23, revenue: 12500 },
      { year: 2022, companies: 78, certifications: 45, revenue: 28900 },
      { year: 2023, companies: 124, certifications: 67, revenue: 38900 },
      { year: 2024, companies: 156, certifications: 89, revenue: 45230 }
    ]
  },
  industries: [
    { name: 'Manufactura', companies: 45, certifications: 28, impact: 88 },
    { name: 'Tecnología', companies: 32, certifications: 18, impact: 85 },
    { name: 'Alimentación', companies: 28, certifications: 22, impact: 92 },
    { name: 'Energía', companies: 24, certifications: 15, impact: 90 },
    { name: 'Embalaje', companies: 18, certifications: 12, impact: 87 },
    { name: 'Servicios', companies: 9, certifications: 4, impact: 82 }
  ],
  environmentalImpact: {
    totalWasteReduction: 1250000, // kg
    totalCarbonReduction: 850000, // kg CO2
    totalWaterSaved: 2500000, // liters
    totalEnergySaved: 450000, // kWh
    treesEquivalent: 12500,
    carsOffRoad: 180
  },
  topPerformers: [
    {
      company: 'Sustainable Foods',
      industry: 'Alimentación',
      score: 96,
      impact: 95,
      certifications: 3
    },
    {
      company: 'EcoCorp Solutions',
      industry: 'Manufactura',
      score: 92,
      impact: 90,
      certifications: 3
    },
    {
      company: 'GreenPack Ltd',
      industry: 'Embalaje',
      score: 89,
      impact: 87,
      certifications: 2
    },
    {
      company: 'CleanTech Energy',
      industry: 'Energía',
      score: 87,
      impact: 85,
      certifications: 2
    },
    {
      company: 'BioManufacturing',
      industry: 'Manufactura',
      score: 85,
      impact: 83,
      certifications: 2
    }
  ],
  regionalData: [
    { region: 'Madrid', companies: 45, certifications: 28, impact: 88 },
    { region: 'Barcelona', companies: 38, certifications: 22, impact: 85 },
    { region: 'Valencia', companies: 28, certifications: 18, impact: 87 },
    { region: 'Sevilla', companies: 22, certifications: 12, impact: 84 },
    { region: 'Bilbao', companies: 18, certifications: 9, impact: 82 }
  ],
  productCategories: [
    { category: 'Limpieza', products: 456, sales: 12500, impact: 88 },
    { category: 'Embalajes', products: 324, sales: 8900, impact: 92 },
    { category: 'Utensilios', products: 287, sales: 7600, impact: 85 },
    { category: 'Papelería', products: 180, sales: 4200, impact: 83 }
  ]
};

// Analytics API
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'overview';
  const period = searchParams.get('period') || 'monthly';
  const startDate = searchParams.get('startDate');
  const endDate = searchParams.get('endDate');

  try {
    switch (type) {
      case 'overview':
        return NextResponse.json({
          data: analyticsData.overview,
          timestamp: new Date().toISOString()
        });

      case 'trends':
        return NextResponse.json({
          data: analyticsData.trends[period as keyof typeof analyticsData.trends],
          period,
          timestamp: new Date().toISOString()
        });

      case 'industries':
        return NextResponse.json({
          data: analyticsData.industries,
          timestamp: new Date().toISOString()
        });

      case 'environmental':
        return NextResponse.json({
          data: analyticsData.environmentalImpact,
          timestamp: new Date().toISOString()
        });

      case 'performers':
        return NextResponse.json({
          data: analyticsData.topPerformers,
          timestamp: new Date().toISOString()
        });

      case 'regional':
        return NextResponse.json({
          data: analyticsData.regionalData,
          timestamp: new Date().toISOString()
        });

      case 'products':
        return NextResponse.json({
          data: analyticsData.productCategories,
          timestamp: new Date().toISOString()
        });

      case 'dashboard':
        return NextResponse.json({
          data: {
            overview: analyticsData.overview,
            trends: analyticsData.trends.monthly.slice(-6), // Last 6 months
            industries: analyticsData.industries.slice(0, 5), // Top 5
            environmental: analyticsData.environmentalImpact,
            performers: analyticsData.topPerformers.slice(0, 5) // Top 5
          },
          timestamp: new Date().toISOString()
        });

      default:
        return NextResponse.json({
          error: 'Tipo de análisis no válido'
        }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

// Generate custom report
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      reportType, 
      startDate, 
      endDate, 
      filters = {},
      format = 'json' 
    } = body;

    // Validate required fields
    if (!reportType) {
      return NextResponse.json(
        { error: 'Tipo de reporte requerido' },
        { status: 400 }
      );
    }

    // Generate report based on type
    let reportData = {};

    switch (reportType) {
      case 'certification-summary':
        reportData = {
          totalCertifications: analyticsData.overview.certifiedCompanies,
          pendingCertifications: analyticsData.overview.pendingCertifications,
          inProgressCertifications: analyticsData.overview.inProgressCertifications,
          averageScore: 87,
          topIndustries: analyticsData.industries.slice(0, 3),
          monthlyTrend: analyticsData.trends.monthly.slice(-6)
        };
        break;

      case 'environmental-impact':
        reportData = {
          totalImpact: analyticsData.environmentalImpact,
          topPerformers: analyticsData.topPerformers.slice(0, 5),
          regionalBreakdown: analyticsData.regionalData,
          industryBreakdown: analyticsData.industries
        };
        break;

      case 'business-performance':
        reportData = {
          revenue: analyticsData.overview.totalRevenue,
          growth: analyticsData.overview.monthlyGrowth,
          topCompanies: analyticsData.topPerformers.slice(0, 10),
          productCategories: analyticsData.productCategories,
          trends: analyticsData.trends.yearly
        };
        break;

      case 'custom':
        // Custom report based on filters
        reportData = {
          filters,
          data: analyticsData.overview,
          generatedAt: new Date().toISOString()
        };
        break;

      default:
        return NextResponse.json(
          { error: 'Tipo de reporte no válido' },
          { status: 400 }
        );
    }

    return NextResponse.json({
      report: {
        type: reportType,
        data: reportData,
        generatedAt: new Date().toISOString(),
        format,
        filters
      }
    });

  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

