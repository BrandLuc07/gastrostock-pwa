
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../services/db';
import { Insumo, Category, UnitMeasure } from '../types';
import { ArrowLeft, Save } from 'lucide-react';

export const InsumoForm: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState<Partial<Insumo>>({
    name: '',
    category: Category.OTHER,
    unit: UnitMeasure.UN,
    currentQuantity: 0,
    minStock: 0,
    maxStock: 0,
    unitPrice: 0,
    observations: ''
  });

  useEffect(() => {
    if (id) {
      const insumo = db.getInsumos().find(i => i.id === id);
      if (insumo) setFormData(insumo);
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newInsumo: Insumo = {
      ...formData as Insumo,
      id: isEdit ? id! : crypto.randomUUID(),
      createdAt: isEdit ? (formData.createdAt || Date.now()) : Date.now(),
      currentQuantity: Number(formData.currentQuantity),
      minStock: Number(formData.minStock),
      maxStock: Number(formData.maxStock),
      unitPrice: Number(formData.unitPrice)
    };
    db.saveInsumo(newInsumo);
    navigate('/insumos');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const totalValue = (Number(formData.currentQuantity) || 0) * (Number(formData.unitPrice) || 0);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h2 className="text-2xl font-bold text-gray-800">
          {isEdit ? 'Editar Insumo' : 'Novo Insumo'}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Nome do Insumo *</label>
            <input
              required
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
              placeholder="Ex: Arroz Agulhinha"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Categoria *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            >
              {Object.values(Category).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Unidade de Medida *</label>
            <select
              name="unit"
              value={formData.unit}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            >
              {Object.values(UnitMeasure).map(unit => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Estoque Atual</label>
            <input
              type="number"
              step="any"
              name="currentQuantity"
              value={formData.currentQuantity}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Estoque Mínimo</label>
            <input
              type="number"
              step="any"
              name="minStock"
              value={formData.minStock}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Estoque Máximo</label>
            <input
              type="number"
              step="any"
              name="maxStock"
              value={formData.maxStock}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Valor Unitário (R$)</label>
            <input
              type="number"
              step="0.01"
              name="unitPrice"
              value={formData.unitPrice}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-500">Valor Total Estimado (Automático)</label>
            <div className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg font-bold text-gray-600">
               {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalValue)}
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700">Observações</label>
          <textarea
            name="observations"
            rows={3}
            value={formData.observations}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none resize-none"
            placeholder="Ex: Fornecedor preferencial, prazos de entrega, etc."
          />
        </div>

        <div className="pt-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/insumos')}
            className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors font-medium"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-8 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-bold shadow-sm flex items-center gap-2"
          >
            <Save className="w-5 h-5" />
            Salvar Insumo
          </button>
        </div>
      </form>
    </div>
  );
};
