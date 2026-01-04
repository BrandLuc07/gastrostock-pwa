
export enum UnitMeasure {
  KG = 'Kg',
  G = 'g',
  L = 'L',
  ML = 'ml',
  UN = 'Un',
  PCT = 'Pct',
  CX = 'Cx'
}

export enum TransactionType {
  ENTRY = 'ENTRADA',
  PRODUCTION = 'PRODUÇÃO',
  LOSS = 'PERDA',
  EXPIRY = 'VENCIMENTO',
  ADJUSTMENT = 'AJUSTE'
}

export enum Category {
  PROTEIN = 'Proteínas',
  VEGETABLE = 'Hortifruti',
  DRY = 'Secos',
  DAIRY = 'Laticínios',
  BEVERAGE = 'Bebidas',
  PACKAGING = 'Embalagens',
  CLEANING = 'Limpeza',
  OTHER = 'Outros'
}

export interface Insumo {
  id: string;
  name: string;
  category: Category;
  unit: UnitMeasure;
  currentQuantity: number;
  minStock: number;
  maxStock: number;
  unitPrice: number;
  observations: string;
  createdAt: number;
}

export interface Transaction {
  id: string;
  insumoId: string;
  type: TransactionType;
  quantity: number;
  unitPrice?: number;
  date: number;
  notes?: string;
}

export interface StockStatus {
  label: 'Normal' | 'Atenção' | 'Crítico';
  color: string;
  bgColor: string;
}
