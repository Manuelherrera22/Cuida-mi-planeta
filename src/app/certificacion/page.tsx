'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Award, 
  Shield, 
  CheckCircle, 
  Clock, 
  Users, 
  TrendingUp,
  FileCheck,
  Target,
  Zap,
  ArrowRight,
  Star,
  Building,
  Leaf,
  Globe,
  Heart,
  Download,
  Calendar,
  Phone,
  Mail
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const CertificationPage = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState('basic');

  const certificationSteps = [
    {
      step: 1,
      title: 'Evaluación Inicial',
      description: 'Análisis completo de tu empresa y procesos actuales',
      icon: FileCheck,
      duration: '1-2 semanas',
      color: 'from-blue-500 to-cyan-500',
      details: [
        'Auditoría de procesos actuales',
        'Análisis de impacto ambiental',
        'Evaluación de cumplimiento legal',
        'Identificación de oportunidades'
      ]
    },
    {
      step: 2,
      title: 'Plan de Mejora',
      description: 'Desarrollo de estrategia personalizada de sostenibilidad',
      icon: Target,
      duration: '2-3 semanas',
      color: 'from-green-500 to-emerald-500',
      details: [
        'Estrategia de sostenibilidad personalizada',
        'Plan de implementación detallado',
        'Cronograma de actividades',
        'Presupuesto y recursos necesarios'
      ]
    },
    {
      step: 3,
      title: 'Implementación',
      description: 'Integración de productos biodegradables y procesos',
      icon: Zap,
      duration: '4-6 semanas',
      color: 'from-orange-500 to-amber-500',
      details: [
        'Instalación de productos biodegradables',
        'Capacitación del personal',
        'Implementación de nuevos procesos',
        'Monitoreo y ajustes continuos'
      ]
    },
    {
      step: 4,
      title: 'Certificación',
      description: 'Auditoría final y obtención del Sello Verde',
      icon: Award,
      duration: '1 semana',
      color: 'from-purple-500 to-violet-500',
      details: [
        'Auditoría final de cumplimiento',
        'Evaluación de resultados',
        'Emisión del certificado Sello Verde',
        'Plan de mantenimiento y renovación'
      ]
    },
  ];

  const certificationPlans = [
    {
      id: 'basic',
      name: 'Certificación Básica',
      price: 2500,
      duration: '8-10 semanas',
      description: 'Perfecto para pequeñas empresas que buscan certificación básica',
      features: [
        'Evaluación inicial completa',
        'Plan de mejora personalizado',
        'Productos biodegradables básicos',
        'Certificación Sello Verde',
        'Soporte técnico por 6 meses',
        'Renovación anual incluida'
      ],
      color: 'from-green-500 to-emerald-500',
      popular: false
    },
    {
      id: 'premium',
      name: 'Certificación Premium',
      price: 4500,
      duration: '6-8 semanas',
      description: 'Ideal para empresas medianas que buscan certificación completa',
      features: [
        'Todo lo incluido en Básica',
        'Productos biodegradables premium',
        'Capacitación especializada del equipo',
        'Monitoreo mensual por 1 año',
        'Reportes de impacto ambiental',
        'Certificación internacional',
        'Soporte prioritario 24/7',
        'Renovación y actualizaciones incluidas'
      ],
      color: 'from-blue-500 to-cyan-500',
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Certificación Enterprise',
      price: 8500,
      duration: '4-6 semanas',
      description: 'Para grandes empresas que requieren certificación avanzada',
      features: [
        'Todo lo incluido en Premium',
        'Productos biodegradables personalizados',
        'Consultoría estratégica especializada',
        'Certificación múltiple (ISO 14001, etc.)',
        'Monitoreo continuo y reportes avanzados',
        'Soporte dedicado con consultor asignado',
        'Certificación para múltiples ubicaciones',
        'Programa de mejora continua',
        'Acceso a recursos exclusivos'
      ],
      color: 'from-purple-500 to-violet-500',
      popular: false
    },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Aumento de Ventas',
      description: 'Hasta 25% más ventas por ser empresa sostenible',
      metric: '+25%',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      title: 'Mejor Reputación',
      description: 'Atrae clientes conscientes del medio ambiente',
      metric: '98%',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Shield,
      title: 'Cumplimiento Legal',
      description: 'Cumple con regulaciones ambientales actuales',
      metric: '100%',
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: Star,
      title: 'Diferenciación',
      description: 'Destaca entre la competencia',
      metric: 'Único',
      color: 'from-orange-500 to-amber-500'
    },
  ];

  const certifiedCompanies = [
    {
      name: 'EcoCorp Solutions',
      industry: 'Manufactura',
      certificationDate: '2023',
      impact: '90% reducción de residuos',
      logo: 'EC'
    },
    {
      name: 'GreenTech Industries',
      industry: 'Tecnología',
      certificationDate: '2023',
      impact: '85% reducción de carbono',
      logo: 'GT'
    },
    {
      name: 'Sustainable Foods',
      industry: 'Alimentación',
      certificationDate: '2024',
      impact: '95% productos biodegradables',
      logo: 'SF'
    },
    {
      name: 'Clean Energy Corp',
      industry: 'Energía',
      certificationDate: '2023',
      impact: '80% eficiencia energética',
      logo: 'CE'
    },
    {
      name: 'EcoPackaging Ltd',
      industry: 'Embalaje',
      certificationDate: '2024',
      impact: '100% embalajes sostenibles',
      logo: 'EP'
    },
    {
      name: 'GreenStart',
      industry: 'Startup',
      certificationDate: '2024',
      impact: 'Certificación desde el inicio',
      logo: 'GS'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <Badge className="bg-green-900/30 text-green-300 border-green-700 mb-4">
                <Award className="h-3 w-3 mr-1" />
                Certificación Oficial
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Certificación <span className="gradient-text">Sello Verde</span>
              </h1>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
                Convierte tu empresa en una organización ambientalmente responsable 
                con nuestro proceso de certificación reconocido internacionalmente.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register">
                  <Button 
                    size="lg"
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  >
                    <Award className="h-5 w-5 mr-2" />
                    Iniciar Certificación
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-green-600 text-green-400 hover:bg-green-600 hover:text-white"
                  onClick={() => {
                    // Simular descarga de brochure
                    const link = document.createElement('a');
                    link.href = '/api/placeholder/brochure.pdf';
                    link.download = 'Sello_Verde_Brochure.pdf';
                    link.click();
                  }}
                >
                  <Download className="h-5 w-5 mr-2" />
                  Descargar Brochure
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Process Steps */}
        <section className="py-20 bg-slate-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Proceso de <span className="gradient-text">Certificación</span>
              </h2>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Nuestro proceso estructurado garantiza una certificación exitosa 
                y resultados medibles para tu empresa.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {certificationSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    {/* Connection Line */}
                    {index < certificationSteps.length - 1 && (
                      <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-slate-600 to-slate-700 z-0"></div>
                    )}
                    
                    <div className="eco-card text-center relative z-10 group hover:scale-105 transition-transform duration-300">
                      {/* Step Number */}
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${step.color} text-white font-bold text-xl mb-4 mx-auto`}>
                        {step.step}
                      </div>
                      
                      {/* Icon */}
                      <div className="flex justify-center mb-4">
                        <div className={`p-3 rounded-full bg-gradient-to-r ${step.color} shadow-lg group-hover:shadow-xl transition-shadow`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                      </div>
                      
                      {/* Content */}
                      <h3 className="text-lg font-bold text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-slate-300 text-sm mb-3">
                        {step.description}
                      </p>
                      
                      {/* Duration */}
                      <div className="flex items-center justify-center text-sm text-green-400 mb-4">
                        <Clock className="h-4 w-4 mr-1" />
                        {step.duration}
                      </div>

                      {/* Details */}
                      <div className="space-y-2">
                        {step.details.map((detail, detailIndex) => (
                          <div key={detailIndex} className="flex items-center text-xs text-slate-300">
                            <CheckCircle className="h-3 w-3 text-green-400 mr-1 flex-shrink-0" />
                            {detail}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Certification Plans */}
        <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Planes de <span className="gradient-text">Certificación</span>
              </h2>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Elige el plan que mejor se adapte a las necesidades y tamaño de tu empresa.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {certificationPlans.map((plan, index) => {
                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`eco-card group hover:scale-105 transition-all duration-300 relative ${
                      plan.popular ? 'ring-2 ring-green-500' : ''
                    }`}
                  >
                    {/* Popular Badge */}
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-1">
                          Más Popular
                        </Badge>
                      </div>
                    )}

                    {/* Plan Header */}
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold text-white mb-2">
                        {plan.name}
                      </h3>
                      <p className="text-slate-300 text-sm mb-4">
                        {plan.description}
                      </p>
                      <div className="text-3xl font-bold text-white mb-2">
                        ${plan.price.toLocaleString()}
                      </div>
                      <div className="text-sm text-slate-400">
                        Duración: {plan.duration}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-slate-300">
                          <CheckCircle className="h-4 w-4 text-green-400 mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <Link href="/register">
                      <Button 
                        className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 transition-opacity`}
                        size="lg"
                      >
                        <Award className="h-5 w-5 mr-2" />
                        Seleccionar Plan
                        <ArrowRight className="h-5 w-5 ml-2" />
                      </Button>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-slate-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Beneficios del <span className="gradient-text">Sello Verde</span>
              </h2>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Las empresas certificadas experimentan beneficios medibles y duraderos.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="eco-card text-center group hover:scale-105 transition-transform duration-300"
                  >
                    <div className="flex justify-center mb-4">
                      <div className={`p-4 rounded-full bg-gradient-to-r ${benefit.color} shadow-lg group-hover:shadow-xl transition-shadow`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    
                    <div className="text-3xl font-bold text-white mb-2">
                      {benefit.metric}
                    </div>
                    
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {benefit.title}
                    </h3>
                    
                    <p className="text-slate-300 text-sm">
                      {benefit.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Certified Companies */}
        <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Empresas <span className="gradient-text">Certificadas</span>
              </h2>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Más de 500 empresas ya han obtenido su certificación Sello Verde.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {certifiedCompanies.map((company, index) => (
                <motion.div
                  key={company.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="eco-card group hover:scale-105 transition-transform duration-300"
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="p-3 bg-green-600/20 rounded-full">
                      <Building className="h-6 w-6 text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {company.name}
                      </h3>
                      <Badge variant="secondary" className="bg-slate-700 text-slate-300">
                        {company.industry}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-slate-300">
                      <Calendar className="h-4 w-4 mr-2 text-green-400" />
                      Certificado en {company.certificationDate}
                    </div>
                    <div className="flex items-center text-sm text-slate-300">
                      <TrendingUp className="h-4 w-4 mr-2 text-green-400" />
                      {company.impact}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-green-400">
                      <Award className="h-4 w-4 mr-1" />
                      <span className="text-sm font-medium">Sello Verde</span>
                    </div>
                    <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                      Ver Caso
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-slate-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="eco-card max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  ¿Listo para Certificar tu Empresa?
                </h2>
                <p className="text-slate-300 mb-8">
                  Únete a más de 500 empresas que ya han transformado su impacto ambiental 
                  y han obtenido su certificación Sello Verde.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <div className="p-3 bg-green-600/20 rounded-full w-fit mx-auto mb-3">
                      <Phone className="h-6 w-6 text-green-400" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Consulta Gratuita</h3>
                    <p className="text-slate-300 text-sm">+1 (555) 123-4567</p>
                  </div>
                  <div className="text-center">
                    <div className="p-3 bg-green-600/20 rounded-full w-fit mx-auto mb-3">
                      <Mail className="h-6 w-6 text-green-400" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Email Directo</h3>
                    <p className="text-slate-300 text-sm">certificacion@cuidomplaneta.com</p>
                  </div>
                  <div className="text-center">
                    <div className="p-3 bg-green-600/20 rounded-full w-fit mx-auto mb-3">
                      <Calendar className="h-6 w-6 text-green-400" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Agendar Reunión</h3>
                    <p className="text-slate-300 text-sm">Consulta personalizada</p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/register">
                    <Button 
                      size="lg"
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      <Award className="h-5 w-5 mr-2" />
                      Iniciar Certificación
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-green-600 text-green-400 hover:bg-green-600 hover:text-white"
                    onClick={() => {
                      // Simular agendar consulta
                      window.open('mailto:contacto@cuidomiplaneta.com?subject=Consulta%20Certificación%20Sello%20Verde&body=Hola,%20me%20interesa%20agendar%20una%20consulta%20para%20la%20certificación%20Sello%20Verde.', '_blank');
                    }}
                  >
                    <Calendar className="h-5 w-5 mr-2" />
                    Agendar Consulta
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CertificationPage;
