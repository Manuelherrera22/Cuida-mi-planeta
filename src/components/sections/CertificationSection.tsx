'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Award, 
  Shield, 
  CheckCircle, 
  ArrowRight, 
  Star,
  Users,
  TrendingUp,
  Clock,
  FileCheck,
  Target,
  Zap
} from 'lucide-react';

const CertificationSection = () => {
  const certificationSteps = [
    {
      step: 1,
      title: 'Evaluación Inicial',
      description: 'Análisis completo de tu empresa y procesos actuales',
      icon: FileCheck,
      duration: '1-2 semanas',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      step: 2,
      title: 'Plan de Mejora',
      description: 'Desarrollo de estrategia personalizada de sostenibilidad',
      icon: Target,
      duration: '2-3 semanas',
      color: 'from-green-500 to-emerald-500'
    },
    {
      step: 3,
      title: 'Implementación',
      description: 'Integración de productos biodegradables y procesos',
      icon: Zap,
      duration: '4-6 semanas',
      color: 'from-orange-500 to-amber-500'
    },
    {
      step: 4,
      title: 'Certificación',
      description: 'Auditoría final y obtención del Sello Verde',
      icon: Award,
      duration: '1 semana',
      color: 'from-purple-500 to-violet-500'
    },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Aumento de Ventas',
      description: 'Hasta 25% más ventas por ser empresa sostenible',
      metric: '+25%'
    },
    {
      icon: Users,
      title: 'Mejor Reputación',
      description: 'Atrae clientes conscientes del medio ambiente',
      metric: '98%'
    },
    {
      icon: Shield,
      title: 'Cumplimiento Legal',
      description: 'Cumple con regulaciones ambientales actuales',
      metric: '100%'
    },
    {
      icon: Star,
      title: 'Diferenciación',
      description: 'Destaca entre la competencia',
      metric: 'Único'
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="bg-green-900/30 text-green-300 border-green-700 mb-4">
            <Award className="h-3 w-3 mr-1" />
            Certificación Oficial
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Obtén tu <span className="gradient-text">Sello Verde</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Convierte tu empresa en una organización ambientalmente responsable 
            con nuestro proceso de certificación reconocido internacionalmente.
          </p>
        </motion.div>

        {/* Certification Process */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            Proceso de Certificación
          </h3>
          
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
                  
                  <div className="eco-card text-center relative z-10">
                    {/* Step Number */}
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${step.color} text-white font-bold text-xl mb-4 mx-auto`}>
                      {step.step}
                    </div>
                    
                    {/* Icon */}
                    <div className="flex justify-center mb-4">
                      <div className={`p-3 rounded-full bg-gradient-to-r ${step.color} shadow-lg`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <h4 className="text-lg font-bold text-white mb-2">
                      {step.title}
                    </h4>
                    <p className="text-slate-300 text-sm mb-3">
                      {step.description}
                    </p>
                    
                    {/* Duration */}
                    <div className="flex items-center justify-center text-sm text-green-400">
                      <Clock className="h-4 w-4 mr-1" />
                      {step.duration}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            Beneficios del Sello Verde
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                    <div className="p-4 bg-green-600/20 rounded-full group-hover:bg-green-600/30 transition-colors">
                      <Icon className="h-8 w-8 text-green-400" />
                    </div>
                  </div>
                  
                  <div className="text-3xl font-bold text-white mb-2">
                    {benefit.metric}
                  </div>
                  
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {benefit.title}
                  </h4>
                  
                  <p className="text-slate-300 text-sm">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="eco-card max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              ¿Listo para Certificar tu Empresa?
            </h3>
            <p className="text-slate-300 mb-6">
              Únete a más de 500 empresas que ya han obtenido su Sello Verde 
              y han transformado su impacto ambiental.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                <Award className="h-5 w-5 mr-2" />
                Iniciar Certificación
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-green-600 text-green-400 hover:bg-green-600 hover:text-white"
              >
                <Shield className="h-5 w-5 mr-2" />
                Ver Empresas Certificadas
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-slate-400 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span>Certificación Internacional</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span>Proceso Garantizado</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span>Soporte 24/7</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CertificationSection;

