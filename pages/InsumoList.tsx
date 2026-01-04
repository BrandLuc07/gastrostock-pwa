
import React, { useState, useEffect } from 'react';
import { db } from '../services/db';
import { Insumo, Category } from '../types';
import { Search, Edit2, Trash2, ArrowUpDown, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { StockBadge } from '../components/StockBadge';

export const InsumoList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [insumos, setInsumos] = useState<Insumo[]>(db.getInsumos());

    useEffect(() => {
    setInsumos(db.getInsumos());
  }, []);

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Tem certeza que deseja excluir "${name}"? Todas as movimentações deste item serão apagadas.`)) {
      db.deleteInsumo(id);
      setInsumos(db.getInsumos());
    }
  };

  const filteredInsumos = insumos.filter(i => {
    const matchesSearch = i.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || i.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Estoque de Insumos</h2>
        <Link to="/insumos/new" className="bg-orange-600 text-white px-6 py-2 rounded-lg font-medium shadow-sm hover:bg-orange-700 text-center">
          Novo Insumo
        </Link>
      </div>

      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar por nome..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="text-gray-400 w-5 h-5" />
          <select
            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-orange-500"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">Todas Categorias</option>
            {Object.values(Category).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm uppercase">
              <th className="px-6 py-4 font-semibold">Insumo</th>
              <th className="px-6 py-4 font-semibold">Categoria</th>
              <th className="px-6 py-4 font-semibold text-center">Estoque Atual</th>
              <th className="px-6 py-4 font-semibold text-center">Unidade</th>
              <th className="px-6 py-4 font-semibold text-right">Valor Unit.</th>
              <th className="px-6 py-4 font-semibold text-right">Valor Total</th>
              <th className="px-6 py-4 font-semibold text-center">Status</th>
              <th className="px-6 py-4 font-semibold text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredInsumos.map((insumo) => (
              <tr key={insumo.id} className="hover:bg-gray-50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-900">{insumo.name}</div>
                  <div className="text-xs text-gray-500">Mín: {insumo.minStock} | Máx: {insumo.maxStock}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm bg-gray-100 px-2 py-1 rounded text-gray-600">{insumo.category}</span>
                </td>
                <td className="px-6 py-4 text-center font-medium">
                  {insumo.currentQuantity}
                </td>
                <td className="px-6 py-4 text-center text-gray-600">
                  {insumo.unit}
                </td>
                <td className="px-6 py-4 text-right text-gray-900">
                   {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(insumo.unitPrice)}
                </td>
                <td className="px-6 py-4 text-right font-bold text-gray-900">
                   {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(insumo.unitPrice * insumo.currentQuantity)}
                </td>
                <td className="px-6 py-4 text-center">
                  <StockBadge insumo={insumo} />
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <Link 
                    to={`/insumos/edit/${insumo.id}`}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg inline-block"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Link>
                  <button 
                    onClick={() => handleDelete(insumo.id, insumo.name)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {filteredInsumos.length === 0 && (
              <tr>
                <td colSpan={8} className="px-6 py-12 text-center text-gray-500 italic">
                  Nenhum insumo encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
