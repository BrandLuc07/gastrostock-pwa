
import { Insumo, Transaction } from '../types';

const STORAGE_KEYS = {
  INSUMOS: 'gastrostox_insumos',
  TRANSACTIONS: 'gastrostox_transactions'
};

export const db = {
  getInsumos: (): Insumo[] => {
    const data = localStorage.getItem(STORAGE_KEYS.INSUMOS);
    return data ? JSON.parse(data) : [];
  },

  saveInsumo: (insumo: Insumo) => {
    const insumos = db.getInsumos();
    const index = insumos.findIndex(i => i.id === insumo.id);
    if (index > -1) {
      insumos[index] = insumo;
    } else {
      insumos.push(insumo);
    }
    localStorage.setItem(STORAGE_KEYS.INSUMOS, JSON.stringify(insumos));
  },

  deleteInsumo: (id: string) => {
    const insumos = db.getInsumos().filter(i => i.id !== id);
    const transactions = db.getTransactions().filter(t => t.insumoId !== id);
    localStorage.setItem(STORAGE_KEYS.INSUMOS, JSON.stringify(insumos));
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  },

  getTransactions: (): Transaction[] => {
    const data = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    return data ? JSON.parse(data) : [];
  },

  addTransaction: (transaction: Transaction) => {
    const transactions = db.getTransactions();
    transactions.push(transaction);
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));

    // Update Insumo quantity
    const insumos = db.getInsumos();
    const insumo = insumos.find(i => i.id === transaction.insumoId);
    if (insumo) {
      if (transaction.type === 'ENTRADA') {
        insumo.currentQuantity += transaction.quantity;
        if (transaction.unitPrice) insumo.unitPrice = transaction.unitPrice;
      } else {
        insumo.currentQuantity -= transaction.quantity;
      }
      db.saveInsumo(insumo);
    }
  }
};
