'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Leaf, 
  Award, 
  Package, 
  Building, 
  TrendingUp, 
  Users, 
  Shield, 
  CheckCircle,
  ArrowRight,
  Star,
  Globe,
  Heart,
  Zap,
  Target,
  BarChart3
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);

  React.useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: Leaf,
      title: 'Productos 100% Biodegradables',
      description: 'Todos nuestros productos se descomponen naturalmente sin dañar el medio ambiente.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Award,
      title: 'Certificación Sello Verde',
      description: 'Certificación reconocida internacionalmente para empresas sostenibles.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Shield,
      title: 'Calidad Garantizada',
      description: 'Productos certificados con los más altos estándares de calidad y seguridad.',
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: Users,
      title: 'Soporte Especializado',
      description: 'Equipo de expertos en sostenibilidad para guiar tu transformación empresarial.',
      color: 'from-orange-500 to-amber-500'
    }
  ];

  const stats = [
    { value: '500+', label: 'Empresas Certificadas', icon: Building },
    { value: '1000+', label: 'Productos Sostenibles', icon: Package },
    { value: '95%', label: 'Impacto Ambiental', icon: TrendingUp },
    { value: '98%', label: 'Satisfacción Cliente', icon: Star }
  ];

  const testimonials = [
    {
      name: 'María González',
      company: 'EcoCorp Solutions',
      role: 'CEO',
      content: 'La certificación Sello Verde transformó completamente nuestra empresa. Ahora somos reconocidos como líderes en sostenibilidad.',
      rating: 5,
      avatar: 'MG'
    },
    {
      name: 'Carlos Rodríguez',
      company: 'GreenTech Industries',
      role: 'Director de Sostenibilidad',
      content: 'Los productos biodegradables de Cuido Mi Planeta nos ayudaron a reducir nuestro impacto ambiental en un 85%.',
      rating: 5,
      avatar: 'CR'
    },
    {
      name: 'Ana Martínez',
      company: 'Sustainable Foods',
      role: 'Gerente General',
      content: 'El proceso de certificación fue profesional y eficiente. Recomendamos totalmente sus servicios.',
      rating: 5,
      avatar: 'AM'
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Evaluación',
      description: 'Analizamos tu empresa y procesos actuales',
      icon: BarChart3,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      step: 2,
      title: 'Planificación',
      description: 'Desarrollamos tu estrategia de sostenibilidad',
      icon: Target,
      color: 'from-green-500 to-emerald-500'
    },
    {
      step: 3,
      title: 'Implementación',
      description: 'Integramos productos y procesos sostenibles',
      icon: Zap,
      color: 'from-orange-500 to-amber-500'
    },
    {
      step: 4,
      title: 'Certificación',
      description: 'Obtienes tu certificación Sello Verde',
      icon: Award,
      color: 'from-purple-500 to-violet-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="eco-hero">
          <div className="eco-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <Badge className="eco-badge mb-6">
                <Leaf className="h-3 w-3 mr-1" />
                Certificación Sello Verde Disponible
              </Badge>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Transforma tu Empresa hacia la{' '}
                <span className="gradient-text">
                  Sostenibilidad
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-3xl mx-auto px-4">
                Descubre nuestra gama completa de productos biodegradables y obtén la 
                certificación <strong className="text-green-400">Sello Verde</strong> 
                para convertirte en una empresa ambientalmente responsable.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                <Link href="/certificacion">
                  <Button className="eco-button">
                    <Award className="h-5 w-5 mr-2" />
                    Obtener Certificación
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/productos">
                  <Button variant="outline" className="eco-button-outline">
                    <Package className="h-5 w-5 mr-2" />
                    Ver Productos
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto px-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="eco-card text-center group hover:scale-105 transition-transform duration-300"
                  >
                    <div className="flex justify-center mb-4">
                      <div className="p-3 bg-green-600/20 rounded-full">
                        <Icon className="h-6 w-6 text-green-400" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-white mb-2">
                      {stat.value}
                    </div>
                    <div className="text-slate-300 text-sm">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="eco-section-alt">
          <div className="eco-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                ¿Por qué elegir <span className="gradient-text">Cuido Mi Planeta</span>?
              </h2>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Ofrecemos soluciones integrales para empresas que buscan ser ambientalmente responsables.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="eco-card text-center group hover:scale-105 transition-transform duration-300"
                  >
                    <div className="flex justify-center mb-4">
                      <div className={`p-4 rounded-full bg-gradient-to-r ${feature.color} shadow-lg group-hover:shadow-xl transition-shadow`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-slate-300 text-sm">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="eco-section-dark">
          <div className="eco-container">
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
                Nuestro proceso estructurado garantiza una certificación exitosa y resultados medibles.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="eco-card text-center group hover:scale-105 transition-transform duration-300"
                  >
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${step.color} text-white font-bold text-xl mb-4`}>
                      {step.step}
                    </div>
                    <div className="flex justify-center mb-4">
                      <div className={`p-3 rounded-full bg-gradient-to-r ${step.color} shadow-lg`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-slate-300 text-sm">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="eco-section-alt">
          <div className="eco-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Lo que dicen nuestros <span className="gradient-text">clientes</span>
              </h2>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Más de 500 empresas ya han transformado su impacto ambiental con nosotros.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="eco-card group hover:scale-105 transition-transform duration-300"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{testimonial.name}</h4>
                      <p className="text-slate-400 text-sm">{testimonial.role}</p>
                      <p className="text-green-400 text-sm font-medium">{testimonial.company}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-slate-300 text-sm italic">
                    "{testimonial.content}"
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="eco-section-dark">
          <div className="eco-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="eco-card max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  ¿Listo para Transformar tu Empresa?
                </h2>
                <p className="text-slate-300 mb-8">
                  Únete a más de 500 empresas que ya han obtenido su certificación Sello Verde 
                  y han reducido significativamente su impacto ambiental.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <div className="p-3 bg-green-600/20 rounded-full w-fit mx-auto mb-3">
                      <Award className="h-6 w-6 text-green-400" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Certificación Garantizada</h3>
                    <p className="text-slate-300 text-sm">Proceso 100% exitoso</p>
                  </div>
                  <div className="text-center">
                    <div className="p-3 bg-green-600/20 rounded-full w-fit mx-auto mb-3">
                      <Package className="h-6 w-6 text-green-400" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Productos Premium</h3>
                    <p className="text-slate-300 text-sm">Calidad certificada</p>
                  </div>
                  <div className="text-center">
                    <div className="p-3 bg-green-600/20 rounded-full w-fit mx-auto mb-3">
                      <Users className="h-6 w-6 text-green-400" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Soporte 24/7</h3>
                    <p className="text-slate-300 text-sm">Equipo especializado</p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/certificacion">
                    <Button className="eco-button">
                      <Award className="h-5 w-5 mr-2" />
                      Iniciar Certificación
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/productos">
                    <Button variant="outline" className="eco-button-outline">
                      <Package className="h-5 w-5 mr-2" />
                      Ver Productos
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}