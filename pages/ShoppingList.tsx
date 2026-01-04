
import React, { useMemo } from 'react';
import { db } from '../services/db';
import { ShoppingBasket, Printer, Download } from 'lucide-react';

export const ShoppingList: React.FC = () => {
  const insumos = db.getInsumos();

  const toBuy = useMemo(() => {
    return insumos
      .filter(i => i.currentQuantity <= i.minStock)
      .map(i => ({
        ...i,
        suggested: Math.max(0, i.maxStock - i.currentQuantity),
        estimatedCost: Math.max(0, i.maxStock - i.currentQuantity) * i.unitPrice
      }));
  }, [insumos]);

  const totalEstimated = toBuy.reduce((acc, i) => acc + i.estimatedCost, 0);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ShoppingBasket className="w-8 h-8 text-orange-600" />
          <h2 className="text-2xl font-bold text-gray-800">Lista de Compras Automática</h2>
        </div>
        <div className="flex gap-2 print:hidden">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
          >
            <Printer className="w-5 h-5" /> Imprimir
          </button>
        </div>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <p className="text-sm text-blue-800">
          Esta lista contém todos os itens com estoque igual ou inferior ao mínimo configurado. 
          A quantidade sugerida é calculada para atingir o estoque máximo.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 text-sm uppercase">
            <tr>
              <th className="px-6 py-4 font-semibold">Item</th>
              <th className="px-6 py-4 font-semibold">Categoria</th>
              <th className="px-6 py-4 font-semibold text-center">Atual</th>
              <th className="px-6 py-4 font-semibold text-center">Mínimo</th>
              <th className="px-6 py-4 font-semibold text-center bg-orange-50 text-orange-700">Sugestão de Compra</th>
              <th className="px-6 py-4 font-semibold text-right">Custo Est. (R$)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {toBuy.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="font-bold text-gray-900">{item.name}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{item.category}</td>
                <td className="px-6 py-4 text-center text-red-600 font-medium">{item.currentQuantity} {item.unit}</td>
                <td className="px-6 py-4 text-center text-gray-500">{item.minStock} {item.unit}</td>
                <td className="px-6 py-4 text-center font-bold bg-orange-50 text-orange-600">
                  {item.suggested} {item.unit}
                </td>
                <td className="px-6 py-4 text-right font-medium">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.estimatedCost)}
                </td>
              </tr>
            ))}
            {toBuy.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-gray-500 italic">
                  Seu estoque está saudável. Nenhum item precisa de reposição imediata.
                </td>
              </tr>
            )}
          </tbody>
          {toBuy.length > 0 && (
            <tfoot className="bg-gray-50 font-bold">
              <tr>
                <td colSpan={5} className="px-6 py-4 text-right text-gray-700">Investimento Estimado Total:</td>
                <td className="px-6 py-4 text-right text-orange-600 text-lg">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalEstimated)}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
};
