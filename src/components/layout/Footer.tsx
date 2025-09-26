'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Leaf, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Award,
  Package,
  Building,
  BarChart3,
  Shield,
  Heart,
  Globe
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    productos: [
      { name: 'Detergentes Biodegradables', href: '/productos?category=limpieza' },
      { name: 'Envases Compostables', href: '/productos?category=embalajes' },
      { name: 'Utensilios Ecológicos', href: '/productos?category=utensilios' },
      { name: 'Papelería Sostenible', href: '/productos?category=papeleria' },
    ],
    certificacion: [
      { name: 'Proceso de Certificación', href: '/certificacion#proceso' },
      { name: 'Planes Disponibles', href: '/certificacion#planes' },
      { name: 'Empresas Certificadas', href: '/certificacion#empresas' },
      { name: 'Beneficios del Sello Verde', href: '/certificacion#beneficios' },
    ],
    empresa: [
      { name: 'Sobre Nosotros', href: '/about' },
      { name: 'Nuestro Equipo', href: '/team' },
      { name: 'Casos de Éxito', href: '/success-stories' },
      { name: 'Trabajar con Nosotros', href: '/careers' },
    ],
    soporte: [
      { name: 'Centro de Ayuda', href: '/help' },
      { name: 'Documentación', href: '/docs' },
      { name: 'Contacto', href: '/contact' },
      { name: 'Estado del Servicio', href: '/status' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: Facebook },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'Instagram', href: '#', icon: Instagram },
    { name: 'LinkedIn', href: '#', icon: Linkedin },
  ];

  const certifications = [
    { name: 'ISO 14001', description: 'Gestión Ambiental' },
    { name: 'OK Compost', description: 'Biodegradabilidad' },
    { name: 'FDA Approved', description: 'Seguridad Alimentaria' },
    { name: 'FSC Certified', description: 'Bosques Sostenibles' },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-6 group">
              <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold group-hover:text-green-400 transition-colors">
                  Cuido Mi Planeta
                </h3>
                <p className="text-sm text-green-400">Sello Verde</p>
              </div>
            </Link>
            
            <p className="text-slate-300 mb-6 max-w-md">
              Transformamos empresas hacia la sostenibilidad con productos biodegradables 
              y certificación ambiental reconocida internacionalmente.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3 text-slate-300">
                <Mail className="h-4 w-4 text-green-400" />
                <span>contacto@cuidomplaneta.com</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <Phone className="h-4 w-4 text-green-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <MapPin className="h-4 w-4 text-green-400" />
                <span>Ciudad Verde, País Sostenible</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="p-2 bg-slate-700 rounded-lg hover:bg-green-600 transition-colors group"
                  >
                    <Icon className="h-5 w-5 text-slate-300 group-hover:text-white" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Productos */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Package className="h-5 w-5 mr-2 text-green-400" />
              Productos
            </h4>
            <ul className="space-y-2">
              {footerLinks.productos.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-green-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Certificación */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Award className="h-5 w-5 mr-2 text-green-400" />
              Certificación
            </h4>
            <ul className="space-y-2">
              {footerLinks.certificacion.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-green-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Building className="h-5 w-5 mr-2 text-green-400" />
              Empresa
            </h4>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-green-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16 pt-8 border-t border-slate-700/50">
          <div className="text-center mb-8">
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center justify-center">
              <Shield className="h-5 w-5 mr-2 text-green-400" />
              Certificaciones y Reconocimientos
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-slate-800/50 rounded-lg p-4 hover:bg-slate-700/50 transition-colors"
                >
                  <div className="text-green-400 font-semibold text-sm mb-1">
                    {cert.name}
                  </div>
                  <div className="text-slate-400 text-xs">
                    {cert.description}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 pt-8 border-t border-slate-700/50">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-2xl font-bold text-green-400 mb-1">500+</div>
              <div className="text-slate-300 text-sm">Empresas Certificadas</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-2xl font-bold text-green-400 mb-1">1000+</div>
              <div className="text-slate-300 text-sm">Productos Sostenibles</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-2xl font-bold text-green-400 mb-1">95%</div>
              <div className="text-slate-300 text-sm">Impacto Ambiental</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="text-2xl font-bold text-green-400 mb-1">98%</div>
              <div className="text-slate-300 text-sm">Satisfacción Cliente</div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700/50 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-slate-400">
              <span>© {currentYear} Cuido Mi Planeta. Todos los derechos reservados.</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <Link href="/privacy" className="text-slate-400 hover:text-green-400 transition-colors">
                Política de Privacidad
              </Link>
              <Link href="/terms" className="text-slate-400 hover:text-green-400 transition-colors">
                Términos de Servicio
              </Link>
              <Link href="/cookies" className="text-slate-400 hover:text-green-400 transition-colors">
                Política de Cookies
              </Link>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-700/50 text-center">
            <div className="flex items-center justify-center space-x-2 text-slate-400 text-sm">
              <Heart className="h-4 w-4 text-red-400" />
              <span>Hecho con amor por el planeta</span>
              <Globe className="h-4 w-4 text-green-400" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

