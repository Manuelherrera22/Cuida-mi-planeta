'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  Mail, 
  Phone, 
  Calendar,
  Award,
  Leaf,
  Shield,
  CheckCircle,
  Clock,
  Users
} from 'lucide-react';

const CtaSection = () => {
  const ctaOptions = [
    {
      title: 'Certificación Completa',
      description: 'Proceso completo de certificación Sello Verde con productos incluidos',
      price: 'Desde $2,500',
      duration: '8-12 semanas',
      icon: Award,
      features: [
        'Evaluación completa de la empresa',
        'Plan personalizado de sostenibilidad',
        'Productos biodegradables incluidos',
        'Certificación oficial Sello Verde',
        'Soporte técnico especializado',
        'Renovación anual incluida'
      ],
      color: 'from-green-600 to-emerald-600',
      bgColor: 'bg-green-600/10',
      borderColor: 'border-green-600/20',
      popular: true
    },
    {
      title: 'Solo Productos',
      description: 'Catálogo completo de productos biodegradables para tu empresa',
      price: 'Desde $500',
      duration: 'Inmediato',
      icon: Leaf,
      features: [
        'Acceso a catálogo completo',
        'Descuentos por volumen',
        'Entrega en 24-48 horas',
        'Soporte técnico incluido',
        'Garantía de calidad',
        'Certificados de biodegradabilidad'
      ],
      color: 'from-blue-600 to-cyan-600',
      bgColor: 'bg-blue-600/10',
      borderColor: 'border-blue-600/20',
      popular: false
    },
    {
      title: 'Consultoría',
      description: 'Asesoría especializada para implementar sostenibilidad en tu empresa',
      price: 'Desde $1,200',
      duration: '4-6 semanas',
      icon: Shield,
      features: [
        'Auditoría de sostenibilidad',
        'Plan de implementación',
        'Capacitación del equipo',
        'Seguimiento mensual',
        'Reportes de progreso',
        'Acceso a recursos exclusivos'
      ],
      color: 'from-purple-600 to-violet-600',
      bgColor: 'bg-purple-600/10',
      borderColor: 'border-purple-600/20',
      popular: false
    },
  ];

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      description: 'contacto@cuidomplaneta.com',
      action: 'Enviar Email',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Phone,
      title: 'Teléfono',
      description: '+1 (555) 123-4567',
      action: 'Llamar Ahora',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Calendar,
      title: 'Reunión',
      description: 'Agenda una consulta gratuita',
      action: 'Agendar',
      color: 'from-purple-500 to-violet-500'
    },
  ];

  return (
    <section className="py-20 bg-slate-800/50">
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
            <CheckCircle className="h-3 w-3 mr-1" />
            Comienza Hoy
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            ¿Listo para <span className="gradient-text">Transformar</span> tu Empresa?
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Elige la opción que mejor se adapte a las necesidades de tu empresa 
            y comienza tu camino hacia la sostenibilidad ambiental.
          </p>
        </motion.div>

        {/* CTA Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {ctaOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <motion.div
                key={option.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`eco-card group hover:scale-105 transition-all duration-300 relative ${option.bgColor} ${option.borderColor}`}
              >
                {/* Popular Badge */}
                {option.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-1">
                      Más Popular
                    </Badge>
                  </div>
                )}

                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className={`p-4 rounded-full bg-gradient-to-r ${option.color} shadow-lg group-hover:shadow-xl transition-shadow`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Title and Description */}
                <h3 className="text-xl font-bold text-white mb-2 text-center">
                  {option.title}
                </h3>
                <p className="text-slate-300 text-sm mb-4 text-center">
                  {option.description}
                </p>

                {/* Price and Duration */}
                <div className="text-center mb-6">
                  <div className="text-2xl font-bold text-white mb-1">
                    {option.price}
                  </div>
                  <div className="flex items-center justify-center text-sm text-slate-400">
                    <Clock className="h-4 w-4 mr-1" />
                    {option.duration}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {option.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-slate-300">
                      <CheckCircle className="h-4 w-4 text-green-400 mr-2 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Button 
                  className={`w-full bg-gradient-to-r ${option.color} hover:opacity-90 transition-opacity`}
                  size="lg"
                >
                  <Icon className="h-5 w-5 mr-2" />
                  {option.title === 'Certificación Completa' ? 'Comenzar Certificación' : 
                   option.title === 'Solo Productos' ? 'Ver Catálogo' : 'Solicitar Consultoría'}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </motion.div>
            );
          })}
        </div>

        {/* Contact Methods */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            ¿Prefieres Hablar con un Experto?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="eco-card text-center group hover:scale-105 transition-transform duration-300"
                >
                  <div className="flex justify-center mb-4">
                    <div className={`p-4 rounded-full bg-gradient-to-r ${method.color} shadow-lg group-hover:shadow-xl transition-shadow`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {method.title}
                  </h4>
                  
                  <p className="text-slate-300 text-sm mb-4">
                    {method.description}
                  </p>
                  
                  <Button 
                    variant="outline"
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    {method.action}
                  </Button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="eco-card max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Únete al Movimiento Verde
            </h3>
            <p className="text-slate-300 mb-8">
              Más de 500 empresas ya han transformado su impacto ambiental. 
              ¿Será tu empresa la siguiente en obtener el Sello Verde?
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                <Award className="h-5 w-5 mr-2" />
                Obtener Certificación Ahora
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-green-600 text-green-400 hover:bg-green-600 hover:text-white"
              >
                <Users className="h-5 w-5 mr-2" />
                Hablar con Experto
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-slate-400 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span>Consulta Gratuita</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span>Sin Compromiso</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span>Resultados Garantizados</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;

