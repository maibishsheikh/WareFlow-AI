/**
 * WareFlow AI Shared Type Definitions
 */

export type StockStatus = 'optimal' | 'warning' | 'danger';
export type WavePriority = 'urgent' | 'standard';
export type WaveStatus = 'planned' | 'loading' | 'dispatched' | 'completed';
export type RiskSeverity = 'critical' | 'warning' | 'info';
export type MLEngine = 'ARIMA' | 'Prophet' | 'XGBoost' | 'NeuralTrend';

export interface SKUItem {
  sku: string;
  name: string;
  category: string;
  zone: string;
  stock: number;
  capacity: number;
  reorderPoint: number;
  safetyStock: number;
  unitPrice: number;
  supplier: string;
  status: StockStatus;
  leadTimeDays?: number;
  demandHistory?: number[];
}

export interface PickItem {
  sku: string;
  name: string;
  qty: number;
  zone?: string;
}

export interface WaveItem {
  id: string;
  name: string;
  routeName: string;
  priority: WavePriority;
  distanceKm: number;
  etaMinutes: number;
  capacityUnits: number;
  allocatedUnits: number;
  utilization: number;
  truckId: string;
  status: WaveStatus;
  picks: PickItem[];
}

export interface ForecastPoint {
  day: string;
  actual?: number;
  forecast: number;
  lowerBound: number;
  upperBound: number;
}

export interface SKUForecast {
  sku: string;
  name: string;
  stock: number;
  forecast7d: number;
  forecast30d: number;
  risk: string;
}

export interface RiskEvent {
  id: string;
  sku?: string;
  severity: RiskSeverity;
  title: string;
  description: string;
  timestamp: string;
  actionText: string;
  resolved: boolean;
}

export interface AutomationPolicy {
  demandMultiplier: number;
  leadTimeDays: number;
  serviceLevel: number;
  sustainabilityWeight: number;
}

export interface ActivityLog {
  id: number;
  title: string;
  desc: string;
  time: string;
  color: string;
  iconName?: string;
}

export interface ModelMetrics {
  accuracy: string;
  mape: string;
  confidence: string;
  latency: string;
}
