'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/lib/store';
import { 
  Leaf, 
  Search, 
  Filter, 
  ShoppingCart, 
  Heart,
  Star,
  Package,
  Droplets,
  Box,
  FileText,
  ArrowRight,
  CheckCircle,
  Truck,
  Shield,
  Award
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const { addItem } = useCartStore();

  const categories = [
    { id: 'all', name: 'Todos los Productos', icon: Package },
    { id: 'limpieza', name: 'Limpieza', icon: Droplets },
    { id: 'embalajes', name: 'Embalajes', icon: Box },
    { id: 'utensilios', name: 'Utensilios', icon: Package },
    { id: 'papeleria', name: 'Papelería', icon: FileText },
  ];

  const products = [
    {
      id: 1,
      name: 'Detergente Biodegradable Multiusos',
      category: 'limpieza',
      price: 25.99,
      originalPrice: 32.99,
      rating: 4.9,
      reviews: 156,
      image: '/api/placeholder/300/200',
      description: 'Detergente concentrado 100% biodegradable, ideal para limpieza general',
      features: ['Biodegradable en 28 días', 'Concentrado 5x', 'Sin químicos tóxicos', 'Eficacia comprobada'],
      inStock: true,
      discount: 21,
      badge: 'Más Vendido'
    },
    {
      id: 2,
      name: 'Envases Compostables para Alimentos',
      category: 'embalajes',
      price: 45.50,
      originalPrice: 55.50,
      rating: 4.8,
      reviews: 89,
      image: '/api/placeholder/300/200',
      description: 'Envases resistentes al calor y frío, completamente compostables',
      features: ['Compostable en 90 días', 'Resistente a líquidos', 'Certificación FDA', 'Diseño personalizable'],
      inStock: true,
      discount: 18,
      badge: 'Nuevo'
    },
    {
      id: 3,
      name: 'Cubiertos de Bambú Natural',
      category: 'utensilios',
      price: 18.99,
      originalPrice: 24.99,
      rating: 4.9,
      reviews: 203,
      image: '/api/placeholder/300/200',
      description: 'Set completo de cubiertos de bambú, alternativa ecológica al plástico',
      features: ['100% bambú natural', 'Antibacteriano', 'Lavable y reutilizable', 'Empaque biodegradable'],
      inStock: true,
      discount: 24,
      badge: 'Eco Choice'
    },
    {
      id: 4,
      name: 'Papel Reciclado Oficina',
      category: 'papeleria',
      price: 12.99,
      originalPrice: 16.99,
      rating: 4.7,
      reviews: 67,
      image: '/api/placeholder/300/200',
      description: 'Papel de oficina 100% reciclado, blanco brillante',
      features: ['100% papel reciclado', 'Blanco brillante', 'Compatible con impresoras', 'Empaque mínimo'],
      inStock: true,
      discount: 24,
      badge: 'Sostenible'
    },
    {
      id: 5,
      name: 'Desinfectante Natural',
      category: 'limpieza',
      price: 22.50,
      originalPrice: 28.50,
      rating: 4.8,
      reviews: 134,
      image: '/api/placeholder/300/200',
      description: 'Desinfectante a base de ingredientes naturales, efectivo contra virus y bacterias',
      features: ['Ingredientes naturales', 'Efectivo contra virus', 'Sin alcohol', 'Aroma fresco'],
      inStock: true,
      discount: 21,
      badge: 'Antiviral'
    },
    {
      id: 6,
      name: 'Bolsas Biodegradables',
      category: 'embalajes',
      price: 35.99,
      originalPrice: 42.99,
      rating: 4.9,
      reviews: 178,
      image: '/api/placeholder/300/200',
      description: 'Bolsas resistentes y completamente biodegradables para cualquier uso',
      features: ['Biodegradable en 60 días', 'Resistencia garantizada', 'Múltiples tamaños', 'Certificación OK compost'],
      inStock: true,
      discount: 16,
      badge: 'Certificado'
    },
    {
      id: 7,
      name: 'Platos de Hoja de Palma',
      category: 'utensilios',
      price: 28.99,
      originalPrice: 35.99,
      rating: 4.8,
      reviews: 95,
      image: '/api/placeholder/300/200',
      description: 'Platos desechables hechos de hojas de palma, elegantes y sostenibles',
      features: ['Hojas de palma natural', 'Elegante diseño', 'Resistente a líquidos', 'Compostable'],
      inStock: true,
      discount: 19,
      badge: 'Premium'
    },
    {
      id: 8,
      name: 'Cuadernos Ecológicos',
      category: 'papeleria',
      price: 15.99,
      originalPrice: 19.99,
      rating: 4.6,
      reviews: 78,
      image: '/api/placeholder/300/200',
      description: 'Cuadernos de papel reciclado con cubierta biodegradable',
      features: ['Papel reciclado', 'Cubierta biodegradable', 'Encuadernación sostenible', 'Múltiples tamaños'],
      inStock: true,
      discount: 20,
      badge: 'Eco'
    },
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
                <Leaf className="h-3 w-3 mr-1" />
                Catálogo Completo
              </Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Productos <span className="gradient-text">Biodegradables</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-8 px-4">
                Descubre nuestra amplia gama de productos sostenibles diseñados 
                para empresas que buscan reducir su impacto ambiental.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filters and Search */}
        <section className="py-8 bg-slate-800/50 border-b border-slate-700/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar productos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg transition-all duration-200 text-sm sm:text-base ${
                        selectedCategory === category.id
                          ? 'bg-green-600 text-white'
                          : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-xs sm:text-sm font-medium hidden sm:inline">{category.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="popular">Más Populares</option>
                <option value="price-low">Precio: Menor a Mayor</option>
                <option value="price-high">Precio: Mayor a Menor</option>
                <option value="rating">Mejor Calificación</option>
                <option value="newest">Más Recientes</option>
              </select>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="eco-card group hover:scale-105 transition-all duration-300"
                >
                  {/* Product Image */}
                  <div className="relative mb-4">
                    <div className="aspect-w-16 aspect-h-12 bg-slate-700 rounded-lg overflow-hidden">
                      <div className="w-full h-48 bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center">
                        <Package className="h-16 w-16 text-slate-400" />
                      </div>
                    </div>
                    
                    {/* Badge */}
                    {product.badge && (
                      <Badge className="absolute top-2 left-2 bg-green-600 text-white">
                        {product.badge}
                      </Badge>
                    )}
                    
                    {/* Discount */}
                    {product.discount && (
                      <Badge className="absolute top-2 right-2 bg-red-600 text-white">
                        -{product.discount}%
                      </Badge>
                    )}
                    
                    {/* Wishlist Button */}
                    <button className="absolute bottom-2 right-2 p-2 bg-slate-800/80 rounded-full text-slate-300 hover:text-red-400 hover:bg-slate-700 transition-colors">
                      <Heart className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-green-400 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-slate-300 text-sm mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    
                    {/* Rating */}
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${
                              i < Math.floor(product.rating) 
                                ? 'text-yellow-400 fill-current' 
                                : 'text-slate-400'
                            }`} 
                          />
                        ))}
                      </div>
                      <span className="text-sm text-slate-400">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                    
                    {/* Features */}
                    <div className="space-y-1 mb-4">
                      {product.features.slice(0, 2).map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-xs text-slate-300">
                          <CheckCircle className="h-3 w-3 text-green-400 mr-1 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-xl font-bold text-white">
                        ${product.price}
                      </div>
                      {product.originalPrice && (
                        <div className="text-sm text-slate-400 line-through">
                          ${product.originalPrice}
                        </div>
                      )}
                    </div>
                    <div className="text-sm text-green-400 font-medium">
                      En Stock
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <Button 
                      onClick={() => addItem({
                        id: product.id.toString(),
                        name: product.name,
                        price: product.price,
                        originalPrice: product.originalPrice,
                        image: product.image,
                        category: product.category,
                        inStock: product.inStock,
                        stock: 10 // Default stock value
                      })}
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Agregar al Carrito
                    </Button>
                    <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                      Ver Detalles
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* No Results */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <Package className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  No se encontraron productos
                </h3>
                <p className="text-slate-300 mb-4">
                  Intenta ajustar tus filtros de búsqueda
                </p>
                <Button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                  }}
                  variant="outline"
                  className="border-green-600 text-green-400 hover:bg-green-600 hover:text-white"
                >
                  Limpiar Filtros
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-slate-800/50">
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
                  ¿Necesitas Productos Personalizados?
                </h2>
                <p className="text-slate-300 mb-6">
                  Nuestro equipo puede desarrollar productos biodegradables específicos 
                  para las necesidades únicas de tu empresa.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <div className="p-3 bg-green-600/20 rounded-full w-fit mx-auto mb-3">
                      <Truck className="h-6 w-6 text-green-400" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Entrega Rápida</h3>
                    <p className="text-slate-300 text-sm">24-48 horas</p>
                  </div>
                  <div className="text-center">
                    <div className="p-3 bg-green-600/20 rounded-full w-fit mx-auto mb-3">
                      <Shield className="h-6 w-6 text-green-400" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Calidad Garantizada</h3>
                    <p className="text-slate-300 text-sm">Certificación oficial</p>
                  </div>
                  <div className="text-center">
                    <div className="p-3 bg-green-600/20 rounded-full w-fit mx-auto mb-3">
                      <Award className="h-6 w-6 text-green-400" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Sello Verde</h3>
                    <p className="text-slate-300 text-sm">Certificación incluida</p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/certificacion">
                    <Button 
                      size="lg"
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      <Package className="h-5 w-5 mr-2" />
                      Solicitar Cotización
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button 
                      variant="outline" 
                      size="lg"
                      className="border-green-600 text-green-400 hover:bg-green-600 hover:text-white"
                    >
                      <Leaf className="h-5 w-5 mr-2" />
                      Consulta Personalizada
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
};

export default ProductsPage;

