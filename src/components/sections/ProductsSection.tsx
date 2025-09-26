'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Leaf, 
  ArrowRight, 
  Package, 
  Droplets, 
  Box, 
  FileText,
  Star,
  CheckCircle,
  ShoppingCart,
  Eye
} from 'lucide-react';

const ProductsSection = () => {
  const productCategories = [
    {
      id: 'limpieza',
      name: 'Productos de Limpieza',
      description: 'Detergentes, desinfectantes y limpiadores 100% biodegradables',
      icon: Droplets,
      products: 25,
      rating: 4.9,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      features: ['Sin químicos tóxicos', 'Biodegradable en 28 días', 'Eficacia comprobada']
    },
    {
      id: 'embalajes',
      name: 'Embalajes Biodegradables',
      description: 'Envases y materiales de embalaje eco-friendly',
      icon: Package,
      products: 18,
      rating: 4.8,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20',
      features: ['Materiales compostables', 'Resistencia garantizada', 'Diseño personalizable']
    },
    {
      id: 'utensilios',
      name: 'Utensilios Ecológicos',
      description: 'Cubiertos, platos y vasos biodegradables',
      icon: Box,
      products: 32,
      rating: 4.9,
      color: 'from-orange-500 to-amber-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20',
      features: ['Materiales naturales', 'Libre de plásticos', 'Certificación FDA']
    },
    {
      id: 'papeleria',
      name: 'Papelería Sostenible',
      description: 'Materiales de oficina y papelería eco-friendly',
      icon: FileText,
      products: 15,
      rating: 4.7,
      color: 'from-purple-500 to-violet-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
      features: ['Papel reciclado', 'Tintas vegetales', 'Empaque mínimo']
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
            <Leaf className="h-3 w-3 mr-1" />
            Productos Certificados
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Productos <span className="gradient-text">Biodegradables</span> para tu Empresa
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Descubre nuestra amplia gama de productos sostenibles diseñados específicamente 
            para empresas que buscan reducir su impacto ambiental.
          </p>
        </motion.div>

        {/* Product Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {productCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`eco-card group hover:scale-105 transition-all duration-300 ${category.bgColor} ${category.borderColor}`}
              >
                {/* Category Icon */}
                <div className="flex justify-center mb-4">
                  <div className={`p-4 rounded-full bg-gradient-to-r ${category.color} shadow-lg group-hover:shadow-xl transition-shadow`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Category Info */}
                <h3 className="text-xl font-bold text-white mb-2 text-center">
                  {category.name}
                </h3>
                <p className="text-slate-300 text-sm mb-4 text-center">
                  {category.description}
                </p>

                {/* Stats */}
                <div className="flex justify-between items-center mb-4 text-sm">
                  <div className="flex items-center text-slate-300">
                    <Package className="h-4 w-4 mr-1" />
                    {category.products} productos
                  </div>
                  <div className="flex items-center text-yellow-400">
                    <Star className="h-4 w-4 mr-1 fill-current" />
                    {category.rating}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {category.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-slate-300">
                      <CheckCircle className="h-4 w-4 text-green-400 mr-2 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <Button 
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    size="sm"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Ver Productos
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full border-slate-600 text-slate-300 hover:bg-slate-700"
                    size="sm"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Más Detalles
                  </Button>
                </div>
              </motion.div>
            );
          })}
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
              ¿Necesitas una Solución Personalizada?
            </h3>
            <p className="text-slate-300 mb-6">
              Nuestro equipo de expertos puede ayudarte a encontrar los productos 
              biodegradables perfectos para tu empresa y sector específico.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                <Package className="h-5 w-5 mr-2" />
                Solicitar Catálogo Completo
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-green-600 text-green-400 hover:bg-green-600 hover:text-white"
              >
                <Leaf className="h-5 w-5 mr-2" />
                Consulta Personalizada
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;

