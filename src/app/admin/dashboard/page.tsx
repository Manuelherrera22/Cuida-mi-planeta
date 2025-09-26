'use client';

import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Users, 
  Package, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Award,
  ShoppingCart,
  Eye,
  Edit,
  Trash2,
  Plus,
  Search,
  Filter,
  Calendar,
  Download
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const AdminDashboard = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');

  // Redirect if not admin
  React.useEffect(() => {
    if (status === 'loading') return;
    if (!session || session.user?.role !== 'ADMIN') {
      router.push('/login');
    }
  }, [session, status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-300">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!session || session.user?.role !== 'ADMIN') {
    return null;
  }

  const stats = [
    {
      title: 'Ingresos Totales',
      value: '$125,430',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500',
      description: 'Este mes'
    },
    {
      title: 'Pedidos',
      value: '1,247',
      change: '+8.2%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'from-blue-500 to-cyan-500',
      description: 'Este mes'
    },
    {
      title: 'Productos',
      value: '156',
      change: '+3',
      trend: 'up',
      icon: Package,
      color: 'from-purple-500 to-violet-500',
      description: 'Activos'
    },
    {
      title: 'Usuarios',
      value: '2,341',
      change: '+15.3%',
      trend: 'up',
      icon: Users,
      color: 'from-orange-500 to-amber-500',
      description: 'Registrados'
    }
  ];

  const recentOrders = [
    {
      id: 'ORD-001',
      customer: 'María González',
      company: 'EcoCorp Solutions',
      total: 245.99,
      status: 'delivered',
      date: '2024-01-15'
    },
    {
      id: 'ORD-002',
      customer: 'Carlos Rodríguez',
      company: 'GreenTech Industries',
      total: 189.50,
      status: 'processing',
      date: '2024-01-14'
    },
    {
      id: 'ORD-003',
      customer: 'Ana Martínez',
      company: 'Sustainable Foods',
      total: 320.75,
      status: 'shipped',
      date: '2024-01-13'
    }
  ];

  const topProducts = [
    {
      name: 'Detergente Biodegradable',
      sales: 156,
      revenue: 4056.44,
      growth: '+12%'
    },
    {
      name: 'Envases Compostables',
      sales: 89,
      revenue: 4049.50,
      growth: '+8%'
    },
    {
      name: 'Cubiertos de Bambú',
      sales: 203,
      revenue: 3854.97,
      growth: '+15%'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-600/20 text-green-300 border-green-700/50';
      case 'processing': return 'bg-yellow-600/20 text-yellow-300 border-yellow-700/50';
      case 'shipped': return 'bg-blue-600/20 text-blue-300 border-blue-700/50';
      default: return 'bg-slate-600/20 text-slate-300 border-slate-700/50';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'delivered': return 'Entregado';
      case 'processing': return 'Procesando';
      case 'shipped': return 'Enviado';
      default: return 'Pendiente';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />
      
      <main className="pt-16">
        {/* Header */}
        <section className="py-8 bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Panel de Administración
                </h1>
                <p className="text-slate-300">
                  Bienvenido, {session.user?.name}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                  <Download className="h-4 w-4 mr-2" />
                  Exportar
                </Button>
                <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Nuevo Producto
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-slate-600/50 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-full bg-gradient-to-r ${stat.color} shadow-lg`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex items-center space-x-1">
                        {stat.trend === 'up' ? (
                          <TrendingUp className="h-4 w-4 text-green-400" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-400" />
                        )}
                        <span className={`text-sm font-medium ${
                          stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {stat.change}
                        </span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {stat.value}
                      </h3>
                      <p className="text-slate-300 text-sm mb-1">
                        {stat.title}
                      </p>
                      <p className="text-slate-400 text-xs">
                        {stat.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Tabs */}
            <div className="flex space-x-1 mb-6">
              {[
                { id: 'overview', name: 'Resumen', icon: BarChart3 },
                { id: 'orders', name: 'Pedidos', icon: ShoppingCart },
                { id: 'products', name: 'Productos', icon: Package },
                { id: 'users', name: 'Usuarios', icon: Users }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-green-600 text-white'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">{tab.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">
                      Pedidos Recientes
                    </h3>
                    <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                      Ver Todos
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                        <div>
                          <p className="text-white font-medium">{order.id}</p>
                          <p className="text-slate-300 text-sm">{order.customer}</p>
                          <p className="text-slate-400 text-xs">{order.company}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-semibold">${order.total}</p>
                          <Badge className={getStatusColor(order.status)}>
                            {getStatusText(order.status)}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Products */}
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">
                      Productos Top
                    </h3>
                    <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                      Ver Todos
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {topProducts.map((product, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                        <div>
                          <p className="text-white font-medium">{product.name}</p>
                          <p className="text-slate-300 text-sm">{product.sales} ventas</p>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-semibold">${product.revenue}</p>
                          <p className="text-green-400 text-sm">{product.growth}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">
                    Gestión de Pedidos
                  </h3>
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Buscar pedidos..."
                        className="pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                      <Filter className="h-4 w-4 mr-2" />
                      Filtros
                    </Button>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">ID</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">Cliente</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">Total</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">Estado</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">Fecha</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                          <td className="py-3 px-4 text-white font-medium">{order.id}</td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="text-white">{order.customer}</p>
                              <p className="text-slate-400 text-sm">{order.company}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-white font-semibold">${order.total}</td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(order.status)}>
                              {getStatusText(order.status)}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-slate-300">{order.date}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <button className="p-1 text-slate-400 hover:text-white transition-colors">
                                <Eye className="h-4 w-4" />
                              </button>
                              <button className="p-1 text-slate-400 hover:text-blue-400 transition-colors">
                                <Edit className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'products' && (
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">
                    Gestión de Productos
                  </h3>
                  <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Nuevo Producto
                  </Button>
                </div>
                <p className="text-slate-300">Funcionalidad de gestión de productos en desarrollo...</p>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">
                    Gestión de Usuarios
                  </h3>
                  <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Nuevo Usuario
                  </Button>
                </div>
                <p className="text-slate-300">Funcionalidad de gestión de usuarios en desarrollo...</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
