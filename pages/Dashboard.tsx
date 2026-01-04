
import React, { useMemo } from 'react';
import { db } from '../services/db';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { TrendingUp, AlertTriangle, CheckCircle2, PackageSearch } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const insumos = db.getInsumos();

  const stats = useMemo(() => {
    const totalValue = insumos.reduce((acc, i) => acc + (i.currentQuantity * i.unitPrice), 0);
    const lowStock = insumos.filter(i => i.currentQuantity <= i.minStock).length;
    const attentionStock = insumos.filter(i => i.currentQuantity > i.minStock && i.currentQuantity <= i.minStock * 1.3).length;
    const healthyStock = insumos.length - lowStock - attentionStock;

    return { totalValue, lowStock, attentionStock, healthyStock, totalCount: insumos.length };
  }, [insumos]);

  const categoryData = useMemo(() => {
    const categories = insumos.reduce((acc: any, i) => {
      acc[i.category] = (acc[i.category] || 0) + (i.currentQuantity * i.unitPrice);
      return acc;
    }, {});
    return Object.keys(categories).map(key => ({ name: key, value: categories[key] }));
  }, [insumos]);

  const COLORS = ['#10B981', '#FBBF24', '#EF4444'];
  const statusData = [
    { name: 'Normal', value: stats.healthyStock },
    { name: 'Atenção', value: stats.attentionStock },
    { name: 'Crítico', value: stats.lowStock },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Painel de Controle</h2>
        <Link to="/insumos/new" className="bg-orange-600 text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-orange-700">
          + Novo Insumo
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Valor em Estoque</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.totalValue)}
              </h3>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Itens Críticos</p>
              <h3 className="text-2xl font-bold text-red-600 mt-1">{stats.lowStock}</h3>
            </div>
            <div className="p-2 bg-red-50 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Total de Insumos</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.totalCount}</h3>
            </div>
            <div className="p-2 bg-purple-50 rounded-lg">
              <PackageSearch className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Saudáveis</p>
              <h3 className="text-2xl font-bold text-green-600 mt-1">{stats.healthyStock}</h3>
            </div>
            <div className="p-2 bg-green-50 rounded-lg">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="font-semibold text-gray-700 mb-4">Saúde do Estoque (Quantidade)</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 text-sm">
            <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-green-500"></div> Normal</span>
            <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-yellow-400"></div> Atenção</span>
            <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-red-500"></div> Crítico</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="font-semibold text-gray-700 mb-4">Distribuição Financeira (R$)</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="value" fill="#EA580C" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Alert List */}
      {stats.lowStock > 0 && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
          <div className="flex">
            <AlertTriangle className="h-6 w-6 text-red-500" />
            <div className="ml-3">
              <p className="text-sm text-red-700">
                Você possui <span className="font-bold">{stats.lowStock}</span> itens abaixo do estoque mínimo. 
                <Link to="/shopping-list" className="ml-2 underline font-semibold">Ver lista de compras</Link>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
