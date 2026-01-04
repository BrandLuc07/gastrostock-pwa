
import React from 'react';
import { Insumo } from '../types';

interface Props {
  insumo: Insumo;
}

export const StockBadge: React.FC<Props> = ({ insumo }) => {
  const getStatus = () => {
    if (insumo.currentQuantity <= insumo.minStock) {
      return { label: 'CRÍTICO', bg: 'bg-red-100', text: 'text-red-700' };
    }
    if (insumo.currentQuantity <= insumo.minStock * 1.3) {
      return { label: 'ATENÇÃO', bg: 'bg-yellow-100', text: 'text-yellow-700' };
    }
    return { label: 'NORMAL', bg: 'bg-green-100', text: 'text-green-700' };
  };

  const status = getStatus();

  return (
    <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${status.bg} ${status.text}`}>
      {status.label}
    </span>
  );
};
