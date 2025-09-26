'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  MessageSquare,
  Leaf,
  Award,
  Building,
  Users,
  ArrowRight
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simular envío de formulario
    const mailtoLink = `mailto:contacto@cuidomiplaneta.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Nombre: ${formData.name}\nEmail: ${formData.email}\nEmpresa: ${formData.company}\nTeléfono: ${formData.phone}\n\nMensaje:\n${formData.message}`
    )}`;
    window.open(mailtoLink, '_blank');
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'contacto@cuidomiplaneta.com',
      description: 'Respuesta en 24 horas'
    },
    {
      icon: Phone,
      title: 'Teléfono',
      value: '+1 (555) 123-4567',
      description: 'Lunes a Viernes 9:00 - 18:00'
    },
    {
      icon: MapPin,
      title: 'Dirección',
      value: 'Ciudad Verde, País Sostenible',
      description: 'Oficina principal'
    },
    {
      icon: Clock,
      title: 'Horarios',
      value: 'Lun - Vie: 9:00 - 18:00',
      description: 'Sáb: 9:00 - 14:00'
    }
  ];

  const services = [
    {
      icon: Award,
      title: 'Certificación Sello Verde',
      description: 'Proceso completo de certificación ambiental'
    },
    {
      icon: Leaf,
      title: 'Productos Biodegradables',
      description: 'Catálogo completo de productos sostenibles'
    },
    {
      icon: Building,
      title: 'Consultoría Empresarial',
      description: 'Asesoría en sostenibilidad corporativa'
    },
    {
      icon: Users,
      title: 'Capacitación',
      description: 'Programas de formación en sostenibilidad'
    }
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
                <MessageSquare className="h-3 w-3 mr-1" />
                Contacto Directo
              </Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                ¿Tienes <span className="gradient-text">Preguntas</span>?
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-8 px-4">
                Nuestro equipo de expertos en sostenibilidad está listo para ayudarte 
                a transformar tu empresa hacia un futuro más verde.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16 bg-slate-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center group"
                  >
                    <div className="p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors">
                      <div className="flex justify-center mb-4">
                        <div className="p-3 bg-green-600/20 rounded-full">
                          <Icon className="h-6 w-6 text-green-400" />
                        </div>
                      </div>
                      <h3 className="text-white font-semibold mb-2">{info.title}</h3>
                      <p className="text-green-400 font-medium mb-1">{info.value}</p>
                      <p className="text-slate-300 text-sm">{info.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form and Services */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-slate-800/50 rounded-lg p-8"
              >
                <h2 className="text-2xl font-bold text-white mb-6">
                  Envíanos un Mensaje
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Nombre *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Tu nombre completo"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="tu@empresa.com"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Empresa
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Nombre de tu empresa"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Teléfono
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Asunto *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Selecciona un asunto</option>
                      <option value="Certificación Sello Verde">Certificación Sello Verde</option>
                      <option value="Productos Biodegradables">Productos Biodegradables</option>
                      <option value="Consultoría Empresarial">Consultoría Empresarial</option>
                      <option value="Capacitación">Capacitación</option>
                      <option value="Soporte Técnico">Soporte Técnico</option>
                      <option value="Otro">Otro</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Mensaje *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                      placeholder="Cuéntanos cómo podemos ayudarte..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    size="lg"
                  >
                    <Send className="h-5 w-5 mr-2" />
                    Enviar Mensaje
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </form>
              </motion.div>

              {/* Services */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Nuestros Servicios
                  </h2>
                  <div className="space-y-4">
                    {services.map((service, index) => {
                      const Icon = service.icon;
                      return (
                        <motion.div
                          key={service.title}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className="bg-slate-800/50 rounded-lg p-6 hover:bg-slate-700/50 transition-colors"
                        >
                          <div className="flex items-start space-x-4">
                            <div className="p-3 bg-green-600/20 rounded-full flex-shrink-0">
                              <Icon className="h-6 w-6 text-green-400" />
                            </div>
                            <div>
                              <h3 className="text-white font-semibold mb-2">
                                {service.title}
                              </h3>
                              <p className="text-slate-300 text-sm">
                                {service.description}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-lg p-8 border border-green-600/30">
                  <h3 className="text-xl font-bold text-white mb-4">
                    ¿Listo para Empezar?
                  </h3>
                  <p className="text-slate-300 mb-6">
                    Únete a más de 500 empresas que ya han obtenido su certificación Sello Verde.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/certificacion">
                      <Button className="w-full sm:w-auto bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                        <Award className="h-5 w-5 mr-2" />
                        Ver Certificación
                      </Button>
                    </Link>
                    <Link href="/productos">
                      <Button variant="outline" className="w-full sm:w-auto border-green-600 text-green-400 hover:bg-green-600 hover:text-white">
                        <Leaf className="h-5 w-5 mr-2" />
                        Ver Productos
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
