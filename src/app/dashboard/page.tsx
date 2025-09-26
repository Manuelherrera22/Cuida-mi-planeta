'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Building, 
  Users, 
  Award, 
  TrendingUp, 
  Package, 
  Leaf,
  Shield,
  BarChart3,
  Settings,
  Bell,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  Plus,
  Calendar,
  DollarSign,
  Target,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPeriod, setSelectedPeriod] = useState('30d');

  const stats = [
    {
      title: 'Impacto Ambiental',
      value: '85%',
      change: '+12%',
      trend: 'up',
      icon: Leaf,
      color: 'from-green-500 to-emerald-500',
      description: 'Reducción de residuos'
    },
    {
      title: 'Productos Vendidos',
      value: '1,247',
      change: '+8%',
      trend: 'up',
      icon: Package,
      color: 'from-blue-500 to-cyan-500',
      description: 'Este mes'
    },
    {
      title: 'Empresas Certificadas',
      value: '23',
      change: '+3',
      trend: 'up',
      icon: Award,
      color: 'from-purple-500 to-violet-500',
      description: 'Nuevas certificaciones'
    },
    {
      title: 'Ingresos',
      value: '$45,230',
      change: '+15%',
      trend: 'up',
      icon: DollarSign,
      color: 'from-orange-500 to-amber-500',
      description: 'Este mes'
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'certification',
      title: 'Nueva certificación completada',
      description: 'EcoCorp Solutions obtuvo su Sello Verde',
      time: '2 horas',
      status: 'completed',
      icon: Award
    },
    {
      id: 2,
      type: 'order',
      title: 'Nueva orden procesada',
      description: 'Pedido de productos biodegradables - $2,450',
      time: '4 horas',
      status: 'completed',
      icon: Package
    },
    {
      id: 3,
      type: 'consultation',
      title: 'Consulta programada',
      description: 'Reunión con GreenTech Industries',
      time: '6 horas',
      status: 'pending',
      icon: Calendar
    },
    {
      id: 4,
      type: 'alert',
      title: 'Stock bajo',
      description: 'Detergente biodegradable - Solo 15 unidades',
      time: '8 horas',
      status: 'warning',
      icon: AlertCircle
    },
  ];

  const companies = [
    {
      id: 1,
      name: 'EcoCorp Solutions',
      industry: 'Manufactura',
      status: 'certified',
      certificationDate: '2024-01-15',
      impact: '90%',
      products: 25,
      revenue: '$12,450'
    },
    {
      id: 2,
      name: 'GreenTech Industries',
      industry: 'Tecnología',
      status: 'in-progress',
      certificationDate: '2024-02-01',
      impact: '75%',
      products: 18,
      revenue: '$8,920'
    },
    {
      id: 3,
      name: 'Sustainable Foods',
      industry: 'Alimentación',
      status: 'certified',
      certificationDate: '2024-01-20',
      impact: '95%',
      products: 32,
      revenue: '$15,680'
    },
    {
      id: 4,
      name: 'Clean Energy Corp',
      industry: 'Energía',
      status: 'pending',
      certificationDate: '2024-02-15',
      impact: '60%',
      products: 12,
      revenue: '$5,230'
    },
  ];

  const products = [
    {
      id: 1,
      name: 'Detergente Biodegradable',
      category: 'Limpieza',
      stock: 45,
      price: 25.99,
      sales: 156,
      status: 'active'
    },
    {
      id: 2,
      name: 'Envases Compostables',
      category: 'Embalaje',
      stock: 12,
      price: 45.50,
      sales: 89,
      status: 'low-stock'
    },
    {
      id: 3,
      name: 'Cubiertos de Bambú',
      category: 'Utensilios',
      stock: 78,
      price: 18.99,
      sales: 203,
      status: 'active'
    },
    {
      id: 4,
      name: 'Papel Reciclado',
      category: 'Papelería',
      stock: 5,
      price: 12.99,
      sales: 67,
      status: 'out-of-stock'
    },
  ];

  const tabs = [
    { id: 'overview', name: 'Resumen', icon: BarChart3 },
    { id: 'companies', name: 'Empresas', icon: Building },
    { id: 'products', name: 'Productos', icon: Package },
    { id: 'certifications', name: 'Certificaciones', icon: Award },
    { id: 'settings', name: 'Configuración', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />
      
      <main className="pt-16">
        {/* Dashboard Header */}
        <section className="py-8 bg-slate-800/50 border-b border-slate-700/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Panel de Administración
                </h1>
                <p className="text-slate-300">
                  Gestiona tu plataforma de productos biodegradables y certificaciones
                </p>
              </div>
              
              <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="7d">Últimos 7 días</option>
                  <option value="30d">Últimos 30 días</option>
                  <option value="90d">Últimos 90 días</option>
                  <option value="1y">Último año</option>
                </select>
                
                <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                  <Download className="h-4 w-4 mr-2" />
                  Exportar
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <section className="py-4 bg-slate-800/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-green-600 text-white'
                        : 'text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">{tab.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Dashboard Content */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="eco-card group hover:scale-105 transition-transform duration-300"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className={`p-3 rounded-full bg-gradient-to-r ${stat.color} shadow-lg`}>
                            <Icon className="h-6 w-6 text-white" />
                          </div>
                          <div className={`flex items-center text-sm ${
                            stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {stat.trend === 'up' ? (
                              <ArrowUp className="h-4 w-4 mr-1" />
                            ) : (
                              <ArrowDown className="h-4 w-4 mr-1" />
                            )}
                            {stat.change}
                          </div>
                        </div>
                        
                        <div className="text-2xl font-bold text-white mb-1">
                          {stat.value}
                        </div>
                        <div className="text-sm text-slate-300 mb-2">
                          {stat.title}
                        </div>
                        <div className="text-xs text-slate-400">
                          {stat.description}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Recent Activities */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="eco-card">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                      <Bell className="h-5 w-5 mr-2 text-green-400" />
                      Actividad Reciente
                    </h3>
                    <div className="space-y-4">
                      {recentActivities.map((activity, index) => {
                        const Icon = activity.icon;
                        return (
                          <div key={activity.id} className="flex items-start space-x-3">
                            <div className={`p-2 rounded-full ${
                              activity.status === 'completed' ? 'bg-green-600/20' :
                              activity.status === 'pending' ? 'bg-yellow-600/20' :
                              'bg-red-600/20'
                            }`}>
                              <Icon className={`h-4 w-4 ${
                                activity.status === 'completed' ? 'text-green-400' :
                                activity.status === 'pending' ? 'text-yellow-400' :
                                'text-red-400'
                              }`} />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-white font-medium text-sm">
                                {activity.title}
                              </h4>
                              <p className="text-slate-300 text-xs">
                                {activity.description}
                              </p>
                              <span className="text-slate-400 text-xs">
                                Hace {activity.time}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="eco-card">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2 text-green-400" />
                      Rendimiento del Mes
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300">Certificaciones Completadas</span>
                        <span className="text-white font-semibold">23</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300">Productos Vendidos</span>
                        <span className="text-white font-semibold">1,247</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300">Ingresos Generados</span>
                        <span className="text-white font-semibold">$45,230</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300">Impacto Ambiental</span>
                        <span className="text-green-400 font-semibold">85%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'companies' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white">Empresas</h2>
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Buscar empresas..."
                        className="pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Nueva Empresa
                    </Button>
                  </div>
                </div>

                <div className="eco-card">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-700">
                          <th className="text-left py-3 px-4 text-slate-300 font-medium">Empresa</th>
                          <th className="text-left py-3 px-4 text-slate-300 font-medium">Industria</th>
                          <th className="text-left py-3 px-4 text-slate-300 font-medium">Estado</th>
                          <th className="text-left py-3 px-4 text-slate-300 font-medium">Impacto</th>
                          <th className="text-left py-3 px-4 text-slate-300 font-medium">Productos</th>
                          <th className="text-left py-3 px-4 text-slate-300 font-medium">Ingresos</th>
                          <th className="text-left py-3 px-4 text-slate-300 font-medium">Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {companies.map((company) => (
                          <tr key={company.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                            <td className="py-3 px-4">
                              <div className="flex items-center space-x-3">
                                <div className="p-2 bg-green-600/20 rounded-full">
                                  <Building className="h-4 w-4 text-green-400" />
                                </div>
                                <div>
                                  <div className="text-white font-medium">{company.name}</div>
                                  <div className="text-slate-400 text-sm">{company.certificationDate}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-slate-300">{company.industry}</td>
                            <td className="py-3 px-4">
                              <Badge className={
                                company.status === 'certified' ? 'bg-green-600 text-white' :
                                company.status === 'in-progress' ? 'bg-yellow-600 text-white' :
                                'bg-slate-600 text-slate-300'
                              }>
                                {company.status === 'certified' ? 'Certificado' :
                                 company.status === 'in-progress' ? 'En Proceso' : 'Pendiente'}
                              </Badge>
                            </td>
                            <td className="py-3 px-4 text-green-400 font-semibold">{company.impact}</td>
                            <td className="py-3 px-4 text-slate-300">{company.products}</td>
                            <td className="py-3 px-4 text-white font-semibold">{company.revenue}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center space-x-2">
                                <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                                  <Eye className="h-3 w-3" />
                                </Button>
                                <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                                  <Edit className="h-3 w-3" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'products' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white">Productos</h2>
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Buscar productos..."
                        className="pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Nuevo Producto
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="eco-card group hover:scale-105 transition-transform duration-300"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-green-600/20 rounded-full">
                          <Package className="h-6 w-6 text-green-400" />
                        </div>
                        <Badge className={
                          product.status === 'active' ? 'bg-green-600 text-white' :
                          product.status === 'low-stock' ? 'bg-yellow-600 text-white' :
                          'bg-red-600 text-white'
                        }>
                          {product.status === 'active' ? 'Disponible' :
                           product.status === 'low-stock' ? 'Stock Bajo' : 'Agotado'}
                        </Badge>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {product.name}
                      </h3>
                      <p className="text-slate-300 text-sm mb-4">
                        {product.category}
                      </p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Stock:</span>
                          <span className="text-white font-semibold">{product.stock}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Precio:</span>
                          <span className="text-white font-semibold">${product.price}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Ventas:</span>
                          <span className="text-white font-semibold">{product.sales}</span>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700">
                          <Edit className="h-3 w-3 mr-1" />
                          Editar
                        </Button>
                        <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                          <Eye className="h-3 w-3" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'certifications' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white">Certificaciones</h2>
                  <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                    <Award className="h-4 w-4 mr-2" />
                    Nueva Certificación
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {companies.filter(c => c.status === 'certified' || c.status === 'in-progress').map((company, index) => (
                    <motion.div
                      key={company.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="eco-card group hover:scale-105 transition-transform duration-300"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-green-600/20 rounded-full">
                          <Award className="h-6 w-6 text-green-400" />
                        </div>
                        <Badge className={
                          company.status === 'certified' ? 'bg-green-600 text-white' :
                          'bg-yellow-600 text-white'
                        }>
                          {company.status === 'certified' ? 'Certificado' : 'En Proceso'}
                        </Badge>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {company.name}
                      </h3>
                      <p className="text-slate-300 text-sm mb-4">
                        {company.industry}
                      </p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Impacto:</span>
                          <span className="text-green-400 font-semibold">{company.impact}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Fecha:</span>
                          <span className="text-white font-semibold">{company.certificationDate}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Productos:</span>
                          <span className="text-white font-semibold">{company.products}</span>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700">
                          <Eye className="h-3 w-3 mr-1" />
                          Ver Detalles
                        </Button>
                        <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white">Configuración</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="eco-card">
                    <h3 className="text-lg font-semibold text-white mb-4">Información General</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Nombre de la Plataforma
                        </label>
                        <input
                          type="text"
                          defaultValue="Cuido Mi Planeta"
                          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Email de Contacto
                        </label>
                        <input
                          type="email"
                          defaultValue="contacto@cuidomplaneta.com"
                          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Teléfono
                        </label>
                        <input
                          type="tel"
                          defaultValue="+1 (555) 123-4567"
                          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="eco-card">
                    <h3 className="text-lg font-semibold text-white mb-4">Configuración de Certificación</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Duración de Certificación (meses)
                        </label>
                        <input
                          type="number"
                          defaultValue="12"
                          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Criterios Mínimos de Impacto (%)
                        </label>
                        <input
                          type="number"
                          defaultValue="80"
                          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="h-4 w-4 text-green-600 bg-slate-700 border-slate-600 rounded focus:ring-green-500"
                        />
                        <label className="ml-2 text-sm text-slate-300">
                          Renovación automática
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                    Guardar Cambios
                  </Button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DashboardPage;

