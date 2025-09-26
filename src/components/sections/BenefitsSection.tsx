'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Leaf, 
  DollarSign, 
  Users, 
  Globe, 
  TrendingUp, 
  Shield,
  Award,
  Zap,
  Heart,
  Target
} from 'lucide-react';

const BenefitsSection = () => {
  const mainBenefits = [
    {
      icon: DollarSign,
      title: 'Reducción de Costos',
      description: 'Ahorra hasta 30% en costos operativos con productos más eficientes',
      metric: '-30%',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20'
    },
    {
      icon: Globe,
      title: 'Impacto Ambiental',
      description: 'Reduce tu huella de carbono en un 85% con productos biodegradables',
      metric: '-85%',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    },
    {
      icon: Users,
      title: 'Satisfacción del Cliente',
      description: 'Mejora la percepción de tu marca entre clientes conscientes',
      metric: '+40%',
      color: 'from-purple-500 to-violet-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20'
    },
    {
      icon: Shield,
      title: 'Cumplimiento Legal',
      description: 'Cumple con regulaciones ambientales actuales y futuras',
      metric: '100%',
      color: 'from-orange-500 to-amber-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20'
    },
  ];

  const additionalBenefits = [
    {
      icon: TrendingUp,
      title: 'Crecimiento Sostenible',
      description: 'Estrategias de crecimiento que respetan el medio ambiente'
    },
    {
      icon: Award,
      title: 'Reconocimiento Público',
      description: 'Certificación reconocida por organismos internacionales'
    },
    {
      icon: Zap,
      title: 'Eficiencia Operativa',
      description: 'Procesos optimizados para máxima eficiencia energética'
    },
    {
      icon: Heart,
      title: 'Responsabilidad Social',
      description: 'Contribución positiva a la comunidad y el planeta'
    },
    {
      icon: Target,
      title: 'Objetivos ESG',
      description: 'Cumplimiento de objetivos ambientales, sociales y de gobernanza'
    },
    {
      icon: Leaf,
      title: 'Innovación Verde',
      description: 'Acceso a las últimas tecnologías sostenibles'
    },
  ];

  return (
    <section className="py-20 bg-slate-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Beneficios <span className="gradient-text">Comprobados</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Las empresas que adoptan nuestros productos biodegradables y obtienen 
            la certificación Sello Verde experimentan beneficios medibles y duraderos.
          </p>
        </motion.div>

        {/* Main Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {mainBenefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`eco-card group hover:scale-105 transition-all duration-300 ${benefit.bgColor} ${benefit.borderColor}`}
              >
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className={`p-4 rounded-full bg-gradient-to-r ${benefit.color} shadow-lg group-hover:shadow-xl transition-shadow`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Metric */}
                <div className="text-center mb-4">
                  <div className="text-4xl font-bold text-white mb-2">
                    {benefit.metric}
                  </div>
                  <div className="text-sm text-slate-400">
                    Reducción promedio
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 text-center">
                  {benefit.title}
                </h3>
                <p className="text-slate-300 text-sm text-center">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Benefits */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            Beneficios Adicionales
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalBenefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="eco-card group hover:scale-105 transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="p-3 bg-green-600/20 rounded-full group-hover:bg-green-600/30 transition-colors">
                        <Icon className="h-6 w-6 text-green-400" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">
                        {benefit.title}
                      </h4>
                      <p className="text-slate-300 text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="eco-card max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">
              Resultados Comprobados por Nuestros Clientes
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
                  95%
                </div>
                <div className="text-slate-300 text-sm">
                  Reducción de Residuos
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">
                  30%
                </div>
                <div className="text-slate-300 text-sm">
                  Ahorro en Costos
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
            </div>
            
            <p className="text-slate-300 text-lg">
              "Las empresas que implementan nuestros productos biodegradables 
              y obtienen la certificación Sello Verde experimentan mejoras 
              significativas en todos los aspectos de su operación."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsSection;

