import React, { useState, useEffect } from 'react';
import IndustrialLayout from '@/components/IndustrialLayout';
import { Search, Filter, Download, X } from 'lucide-react';
import { toast } from 'sonner';
import { SKUItem } from '@/types';
import { defaultSKUs } from '@/data/mockData';

export default function Inventory() {
  const [skus, setSkus] = useState<SKUItem[]>(defaultSKUs);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [adjustModalSku, setAdjustModalSku] = useState<SKUItem | null>(null);
  const [adjustDelta, setAdjustDelta] = useState<number>(10);
  const [adjustReason, setAdjustReason] = useState('Cycle Count Correction');

  useEffect(() => {
    fetchSnapshot();
  }, []);

  const fetchSnapshot = async () => {
    try {
      const res = await fetch('/api/snapshot');
      if (res.ok) {
        const data = await res.json();
        if (data?.inventory?.length > 0) {
          const mapped: SKUItem[] = data.inventory.map((item: SKUItem) => ({
            sku: item.sku,
            name: item.name,
            category: item.category || 'General',
            zone: item.zone || 'Zone A',
            stock: item.stock,
            capacity: item.capacity || 500,
            reorderPoint: item.reorderPoint || 100,
            safetyStock: item.safetyStock || 40,
            unitPrice: item.unitPrice || 120.0,
            supplier: item.supplier || 'Primary Supplier',
            status:
              item.stock < item.reorderPoint
                ? item.stock < (item.safetyStock || 30)
                  ? 'danger'
                  : 'warning'
                : 'optimal',
          }));
          setSkus(mapped);
        }
      }
    } catch {
      // Keep initial client state if backend offline
    }
  };

  const handleAdjustStock = async () => {
    if (!adjustModalSku) return;

    try {
      await fetch(`/api/inventory/${adjustModalSku.sku}/adjust`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ delta: adjustDelta, reason: adjustReason }),
      });

      toast.success(`Adjusted ${adjustModalSku.sku}`, {
        description: `Updated stock by ${adjustDelta > 0 ? '+' : ''}${adjustDelta} units (${adjustReason}).`,
      });

      setSkus((prev) =>
        prev.map((item) => {
          if (item.sku === adjustModalSku.sku) {
            const newStock = Math.max(0, item.stock + adjustDelta);
            return {
              ...item,
              stock: newStock,
              status:
                newStock < item.reorderPoint
                  ? newStock < item.safetyStock
                    ? 'danger'
                    : 'warning'
                  : 'optimal',
            };
          }
          return item;
        })
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      toast.error('Adjustment Failed', { description: msg });
    } finally {
      setAdjustModalSku(null);
    }
  };

  const filteredSKUs = skus.filter((item) => {
    const matchesSearch =
      item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const categories = Array.from(new Set(skus.map((s) => s.category)));

  return (
    <IndustrialLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white font-mono uppercase">
            SKU Inventory Matrix & Safety Stock Intelligence
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Real-time stock level tracking, automated reorder triggers, and zone capacity management.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              const jsonStr = JSON.stringify(skus, null, 2);
              const blob = new Blob([jsonStr], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'wareflow-inventory-audit.json';
              a.click();
              toast.success('Inventory Audit Exported');
            }}
            aria-label="Export inventory audit as JSON file"
            className="px-4 py-2 rounded-lg bg-slate-900 border border-white/10 hover:border-white/20 text-gray-300 text-xs font-mono font-bold uppercase flex items-center gap-2 transition-all focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Download className="w-4 h-4 text-blue-400" aria-hidden="true" />
            Export Audit
          </button>
        </div>
      </div>

      {/* Summary KPI Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="p-4 rounded-xl glass-panel border border-white/10">
          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">Total SKUs Monitored</span>
          <div className="text-2xl font-bold font-mono text-white mt-1">{skus.length} Items</div>
          <p className="text-[11px] text-gray-400 mt-1">Across 4 Warehouse Zones</p>
        </div>

        <div className="p-4 rounded-xl glass-panel border border-emerald-500/20 bg-emerald-950/10">
          <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase">Optimal Stock</span>
          <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
            {skus.filter((s) => s.status === 'optimal').length} SKUs
          </div>
          <p className="text-[11px] text-emerald-500/80 mt-1">Stock level above reorder point</p>
        </div>

        <div className="p-4 rounded-xl glass-panel border border-amber-500/20 bg-amber-950/10">
          <span className="text-[10px] font-mono text-amber-400 font-bold uppercase">Reorder Warning</span>
          <div className="text-2xl font-bold font-mono text-amber-400 mt-1">
            {skus.filter((s) => s.status === 'warning').length} SKUs
          </div>
          <p className="text-[11px] text-amber-500/80 mt-1">Approaching reorder threshold</p>
        </div>

        <div className="p-4 rounded-xl glass-panel border border-red-500/20 bg-red-950/10">
          <span className="text-[10px] font-mono text-red-400 font-bold uppercase">Stockout Risk (Critical)</span>
          <div className="text-2xl font-bold font-mono text-red-400 mt-1">
            {skus.filter((s) => s.status === 'danger').length} SKUs
          </div>
          <p className="text-[11px] text-red-500/80 mt-1">Stock under safety buffer</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-xl glass-panel border border-white/10 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="w-full md:w-96 relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" aria-hidden="true" />
          <input
            type="text"
            aria-label="Filter SKUs by code, name, or supplier"
            placeholder="Filter SKU-1001, Name, Supplier..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-900 border border-white/10 text-white font-mono text-xs outline-none focus-visible:ring-2 focus-visible:ring-blue-400 placeholder-gray-500"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto font-mono text-xs">
          <Filter className="w-4 h-4 text-gray-400" aria-hidden="true" />
          <select
            aria-label="Filter SKUs by category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-gray-300 outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* High-Density SKU Data Table */}
      <div className="glass-panel rounded-xl border border-white/10 overflow-hidden mb-8">
        <div className="overflow-x-auto thin-scrollbar">
          <table className="w-full text-left font-mono text-xs min-w-[700px]" aria-label="SKU Inventory Table">
            <thead className="bg-[#0f172a] text-gray-400 uppercase tracking-widest border-b border-white/10">
              <tr>
                <th className="p-4" scope="col">SKU Code</th>
                <th className="p-4" scope="col">Item Name</th>
                <th className="p-4" scope="col">Zone</th>
                <th className="p-4" scope="col">Stock Level</th>
                <th className="p-4" scope="col">Reorder Pt</th>
                <th className="p-4" scope="col">Safety Stock</th>
                <th className="p-4" scope="col">Status</th>
                <th className="p-4 text-right" scope="col">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredSKUs.map((item) => (
                <tr key={item.sku} className="hover:bg-slate-800/50 transition-colors">
                  <td className="p-4 font-bold text-blue-400">{item.sku}</td>
                  <td className="p-4 text-white font-sans font-semibold">
                    {item.name}
                    <div className="text-[10px] font-mono text-gray-400 font-normal">{item.supplier}</div>
                  </td>
                  <td className="p-4 text-gray-300">
                    <span className="px-2 py-0.5 rounded bg-slate-800 border border-white/10 text-[10px]">
                      {item.zone}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-white text-sm">{item.stock}</div>
                    <div className="w-24 bg-slate-900 h-1.5 rounded-full overflow-hidden mt-1 border border-white/5">
                      <div
                        className={`h-full ${
                          item.status === 'danger'
                            ? 'bg-red-500'
                            : item.status === 'warning'
                            ? 'bg-amber-500'
                            : 'bg-emerald-400'
                        }`}
                        style={{ width: `${Math.min(100, (item.stock / item.capacity) * 100)}%` }}
                      />
                    </div>
                  </td>
                  <td className="p-4 text-gray-400">{item.reorderPoint} units</td>
                  <td className="p-4 text-gray-400">{item.safetyStock} units</td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        item.status === 'danger'
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse'
                          : item.status === 'warning'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => setAdjustModalSku(item)}
                      aria-label={`Adjust stock level for ${item.sku}`}
                      className="px-2.5 py-1 rounded bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 border border-blue-500/30 font-bold transition-all focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      Adjust
                    </button>
                    {item.status !== 'optimal' && (
                      <button
                        onClick={() =>
                          toast.success(`Purchase Order Generated for ${item.sku}`, {
                            description: `Sent PO for 200 units to ${item.supplier}.`,
                          })
                        }
                        aria-label={`Create Purchase Order for ${item.sku}`}
                        className="px-2.5 py-1 rounded bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-300 border border-emerald-500/30 font-bold transition-all focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        Create PO
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Adjustment Modal */}
      {adjustModalSku && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Stock Adjustment for ${adjustModalSku.sku}`}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-slate-900 border border-white/20 rounded-xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-base font-bold text-white font-mono uppercase">
                Stock Adjustment: {adjustModalSku.sku}
              </h3>
              <button
                onClick={() => setAdjustModalSku(null)}
                aria-label="Close modal"
                className="text-gray-400 hover:text-white p-1"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-gray-300 font-sans">
              Current Stock: <strong className="text-blue-400 font-mono">{adjustModalSku.stock} units</strong> ({adjustModalSku.name})
            </p>

            <div className="space-y-2">
              <label htmlFor="adjustDeltaInput" className="text-xs font-mono text-gray-400">Stock Delta (+/- Units)</label>
              <input
                id="adjustDeltaInput"
                type="number"
                value={adjustDelta}
                onChange={(e) => setAdjustDelta(Number(e.target.value))}
                className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 text-white font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="adjustReasonSelect" className="text-xs font-mono text-gray-400">Reason Tag</label>
              <select
                id="adjustReasonSelect"
                value={adjustReason}
                onChange={(e) => setAdjustReason(e.target.value)}
                className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 text-gray-200 font-mono text-xs outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <option value="Cycle Count Correction">Cycle Count Correction</option>
                <option value="Damaged Goods Receipt">Damaged Goods Receipt</option>
                <option value="Emergency Restock">Emergency Restock</option>
                <option value="Manual Warehouse Override">Manual Warehouse Override</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                onClick={() => setAdjustModalSku(null)}
                className="px-4 py-2 rounded bg-slate-800 text-gray-300 font-mono text-xs hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAdjustStock}
                className="px-5 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-xs uppercase transition-all shadow-[0_0_15px_rgba(59,130,246,0.5)] focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Confirm Stock Adjustment
              </button>
            </div>
          </div>
        </div>
      )}
    </IndustrialLayout>
  );
}
