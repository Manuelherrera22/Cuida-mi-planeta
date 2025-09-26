'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Star, 
  Quote, 
  ArrowRight, 
  Users, 
  Award,
  Building,
  Leaf,
  CheckCircle
} from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: 'María González',
      position: 'Directora de Sostenibilidad',
      company: 'EcoCorp Solutions',
      industry: 'Manufactura',
      rating: 5,
      text: 'La certificación Sello Verde transformó completamente nuestra empresa. No solo redujimos nuestro impacto ambiental en un 90%, sino que también aumentamos nuestras ventas en un 25%.',
      avatar: 'MG',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20'
    },
    {
      id: 2,
      name: 'Carlos Rodríguez',
      position: 'CEO',
      company: 'GreenTech Industries',
      industry: 'Tecnología',
      rating: 5,
      text: 'Los productos biodegradables de Cuido Mi Planeta nos ayudaron a cumplir con todas las regulaciones ambientales. Nuestros clientes ahora nos ven como líderes en sostenibilidad.',
      avatar: 'CR',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    },
    {
      id: 3,
      name: 'Ana Martínez',
      position: 'Gerente de Operaciones',
      company: 'Sustainable Foods',
      industry: 'Alimentación',
      rating: 5,
      text: 'El proceso de certificación fue excepcional. El equipo nos guió paso a paso y ahora somos una empresa completamente sostenible. La diferencia en nuestra reputación es increíble.',
      avatar: 'AM',
      color: 'from-purple-500 to-violet-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20'
    },
    {
      id: 4,
      name: 'Roberto Silva',
      position: 'Director General',
      company: 'Clean Energy Corp',
      industry: 'Energía',
      rating: 5,
      text: 'Implementar los productos biodegradables fue la mejor decisión que tomamos. Ahorramos 40% en costos operativos y nuestros empleados están más motivados que nunca.',
      avatar: 'RS',
      color: 'from-orange-500 to-amber-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20'
    },
    {
      id: 5,
      name: 'Laura Fernández',
      position: 'Responsable de Calidad',
      company: 'EcoPackaging Ltd',
      industry: 'Embalaje',
      rating: 5,
      text: 'La certificación Sello Verde nos abrió puertas que nunca imaginamos. Ahora trabajamos con las empresas más grandes del país que buscan proveedores sostenibles.',
      avatar: 'LF',
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-500/10',
      borderColor: 'border-pink-500/20'
    },
    {
      id: 6,
      name: 'Diego Herrera',
      position: 'Fundador',
      company: 'GreenStart',
      industry: 'Startup',
      rating: 5,
      text: 'Como startup, necesitábamos diferenciarnos. La certificación Sello Verde nos dio la credibilidad que necesitábamos para competir con empresas establecidas.',
      avatar: 'DH',
      color: 'from-teal-500 to-cyan-500',
      bgColor: 'bg-teal-500/10',
      borderColor: 'border-teal-500/20'
    },
  ];

  const companyLogos = [
    { name: 'EcoCorp Solutions', industry: 'Manufactura' },
    { name: 'GreenTech Industries', industry: 'Tecnología' },
    { name: 'Sustainable Foods', industry: 'Alimentación' },
    { name: 'Clean Energy Corp', industry: 'Energía' },
    { name: 'EcoPackaging Ltd', industry: 'Embalaje' },
    { name: 'GreenStart', industry: 'Startup' },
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
            <Star className="h-3 w-3 mr-1" />
            Testimonios Reales
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Lo que Dicen Nuestros <span className="gradient-text">Clientes</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Más de 500 empresas han transformado su impacto ambiental con nuestros 
            productos biodegradables y certificación Sello Verde.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`eco-card group hover:scale-105 transition-all duration-300 ${testimonial.bgColor} ${testimonial.borderColor}`}
            >
              {/* Quote Icon */}
              <div className="flex justify-center mb-4">
                <div className={`p-3 rounded-full bg-gradient-to-r ${testimonial.color} shadow-lg`}>
                  <Quote className="h-6 w-6 text-white" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex justify-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-slate-300 text-sm mb-6 text-center italic">
                "{testimonial.text}"
              </blockquote>

              {/* Author Info */}
              <div className="text-center">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r ${testimonial.color} text-white font-bold text-lg mb-3`}>
                  {testimonial.avatar}
                </div>
                <h4 className="text-white font-semibold mb-1">
                  {testimonial.name}
                </h4>
                <p className="text-slate-400 text-sm mb-1">
                  {testimonial.position}
                </p>
                <p className="text-green-400 text-sm font-medium">
                  {testimonial.company}
                </p>
                <Badge variant="secondary" className="mt-2 bg-slate-700 text-slate-300">
                  {testimonial.industry}
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Company Logos Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            Empresas que Confían en Nosotros
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {companyLogos.map((company, index) => (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="eco-card text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="flex justify-center mb-3">
                  <div className="p-3 bg-green-600/20 rounded-full group-hover:bg-green-600/30 transition-colors">
                    <Building className="h-6 w-6 text-green-400" />
                  </div>
                </div>
                <h4 className="text-white font-semibold text-sm mb-1">
                  {company.name}
                </h4>
                <Badge variant="secondary" className="bg-slate-700 text-slate-300 text-xs">
                  {company.industry}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="eco-card max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">
              Resultados Comprobados
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">
                  500+
                </div>
                <div className="text-slate-300 text-sm">
                  Empresas Certificadas
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">
                  98%
                </div>
                <div className="text-slate-300 text-sm">
                  Satisfacción Cliente
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">
                  25%
                </div>
                <div className="text-slate-300 text-sm">
                  Aumento Ventas
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">
                  90%
                </div>
                <div className="text-slate-300 text-sm">
                  Reducción Impacto
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                <Users className="h-5 w-5 mr-2" />
                Únete a Nuestros Clientes
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-green-600 text-green-400 hover:bg-green-600 hover:text-white"
              >
                <Award className="h-5 w-5 mr-2" />
                Ver Casos de Éxito
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

