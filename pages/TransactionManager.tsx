
import React, { useState } from 'react';
import { db } from '../services/db';
import { TransactionType, Insumo } from '../types';
import { PlusCircle, MinusCircle, History } from 'lucide-react';

export const TransactionManager: React.FC = () => {
  const [insumos] = useState<Insumo[]>(db.getInsumos());
  const [transactions, setTransactions] = useState(db.getTransactions().sort((a, b) => b.date - a.date));
  
  const [selectedInsumoId, setSelectedInsumoId] = useState('');
  const [type, setType] = useState<TransactionType>(TransactionType.ENTRY);
  const [quantity, setQuantity] = useState<number>(0);
  const [unitPrice, setUnitPrice] = useState<number>(0);
  const [notes, setNotes] = useState('');

  const selectedInsumo = insumos.find(i => i.id === selectedInsumoId);

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInsumoId || quantity <= 0) return;

    const newTransaction = {
      id: crypto.randomUUID(),
      insumoId: selectedInsumoId,
      type,
      quantity,
      unitPrice: type === TransactionType.ENTRY ? unitPrice : undefined,
      date: Date.now(),
      notes
    };

    db.addTransaction(newTransaction);
    setTransactions(db.getTransactions().sort((a, b) => b.date - a.date));
    
    // Reset form
    setQuantity(0);
    setNotes('');
  };

  const getTypeStyle = (t: TransactionType) => {
    switch (t) {
      case TransactionType.ENTRY: return 'bg-green-100 text-green-700';
      case TransactionType.LOSS: return 'bg-red-100 text-red-700';
      case TransactionType.PRODUCTION: return 'bg-blue-100 text-blue-700';
      case TransactionType.EXPIRY: return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">Nova Movimentação</h2>
        <form onSubmit={handleAddTransaction} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Insumo</label>
            <select
              required
              value={selectedInsumoId}
              onChange={(e) => {
                setSelectedInsumoId(e.target.value);
                const i = insumos.find(ins => ins.id === e.target.value);
                if (i) setUnitPrice(i.unitPrice);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            >
              <option value="">Selecione...</option>
              {insumos.map(i => (
                <option key={i.id} value={i.id}>{i.name} ({i.unit})</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Tipo de Movimento</label>
            <select
              required
              value={type}
              onChange={(e) => setType(e.target.value as TransactionType)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            >
              {Object.values(TransactionType).map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-1">
              <label className="text-sm font-semibold text-gray-700">Qtd ({selectedInsumo?.unit || '-'})</label>
              <input
                required
                type="number"
                step="any"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>
            {type === TransactionType.ENTRY && (
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">Preço Unit. (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Notas / Motivo</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
              placeholder="Ex: Nota Fiscal 123 ou Produção Jantar"
            />
          </div>

          <button
            type="submit"
            disabled={!selectedInsumoId || quantity <= 0}
            className="w-full py-3 bg-orange-600 text-white rounded-lg font-bold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {type === TransactionType.ENTRY ? <PlusCircle className="w-5 h-5" /> : <MinusCircle className="w-5 h-5" />}
            Confirmar Movimento
          </button>
        </form>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <div className="flex items-center gap-2">
           <History className="w-6 h-6 text-gray-400" />
           <h2 className="text-2xl font-bold text-gray-800">Histórico Recente</h2>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="max-h-[600px] overflow-y-auto">
            <table className="w-full text-left">
              <thead className="sticky top-0 bg-gray-50 text-gray-600 text-xs uppercase z-10">
                <tr>
                  <th className="px-6 py-3 font-semibold">Data</th>
                  <th className="px-6 py-3 font-semibold">Insumo</th>
                  <th className="px-6 py-3 font-semibold">Tipo</th>
                  <th className="px-6 py-3 font-semibold text-right">Qtd</th>
                  <th className="px-6 py-3 font-semibold text-right">Valor Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {transactions.map((t) => {
                  const ins = insumos.find(i => i.id === t.insumoId);
                  return (
                    <tr key={t.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-xs text-gray-500">
                        {new Date(t.date).toLocaleDateString('pt-BR')} {new Date(t.date).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {ins?.name || 'Insumo excluído'}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${getTypeStyle(t.type)}`}>
                          {t.type}
                        </span>
                      </td>
                      <td className={`px-6 py-4 text-right font-bold ${t.type === 'ENTRADA' ? 'text-green-600' : 'text-red-600'}`}>
                        {t.type === 'ENTRADA' ? '+' : '-'}{t.quantity} {ins?.unit}
                      </td>
                      <td className="px-6 py-4 text-right text-sm text-gray-600">
                        {t.unitPrice ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(t.unitPrice * t.quantity) : '-'}
                      </td>
                    </tr>
                  );
                })}
                {transactions.length === 0 && (
                   <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                      Nenhuma movimentação registrada.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
