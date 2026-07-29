'use client';

import React, { useState, useEffect } from 'react';
import { RefreshCw, Plus, Minus, CheckCircle2, History, UserCheck, ShieldCheck } from 'lucide-react';
import { inventoryService, DEFAULT_PHARMACY_ID } from '../../services/inventoryService';

export default function StockUpdatesPage() {
  const [items, setItems] = useState([]);
  const [selectedMedId, setSelectedMedId] = useState('');
  const [adjustmentType, setAdjustmentType] = useState('IN'); // IN, OUT, ADJUST
  const [qtyChange, setQtyChange] = useState(25);
  const [reason, setReason] = useState('Purchase Restock');
  const [updatedBy, setUpdatedBy] = useState('Pharmacy Manager');
  const [movements, setMovements] = useState([]);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const loadData = async () => {
      const res = await inventoryService.getPharmacyInventory(DEFAULT_PHARMACY_ID);
      if (res.data?.items) {
        setItems(res.data.items);
        if (res.data.items.length > 0) {
          setSelectedMedId(res.data.items[0].id);
        }
      }
      // Demo movement history
      setMovements([
        { id: 'm1', medicine_name: 'Dolo 650 Tablet', movement_type: 'IN', quantity_changed: 50, reason: 'Purchase Restock', updated_by: 'Pharmacy Manager', created_at: 'Today, 10:15 AM' },
        { id: 'm2', medicine_name: 'Augmentin 625 Duo', movement_type: 'OUT', quantity_changed: 10, reason: 'Customer Sale', updated_by: 'Dispenser Staff', created_at: 'Today, 09:30 AM' },
        { id: 'm3', medicine_name: 'Glycomet 500mg', movement_type: 'ADJUST', quantity_changed: 5, reason: 'Physical Audit Variance', updated_by: 'Store Admin', created_at: 'Yesterday' },
      ]);
    };
    loadData();
  }, []);

  const handleAdjustSubmit = async (e) => {
    e.preventDefault();
    const targetItem = items.find((i) => i.id === selectedMedId);
    if (!targetItem) return;

    const delta = adjustmentType === 'OUT' ? -Math.abs(qtyChange) : Math.abs(qtyChange);
    const newQty = Math.max(0, targetItem.stock_quantity + delta);

    await inventoryService.updateStock(selectedMedId, {
      stock_quantity: newQty,
      is_available: newQty > 0,
      reason: reason,
    });

    const newMovement = {
      id: `m-${Date.now()}`,
      medicine_name: targetItem.medicine?.name || 'Medicine',
      movement_type: adjustmentType,
      quantity_changed: Math.abs(qtyChange),
      reason: reason,
      updated_by: updatedBy,
      created_at: 'Just Now',
    };

    setMovements([newMovement, ...movements]);
    setToast(`Stock updated! Logged movement: ${adjustmentType} (${qtyChange} units) for ${targetItem.medicine?.name}`);
    setTimeout(() => setToast(''), 3500);
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <RefreshCw className="w-8 h-8 text-emerald-600" /> Stock Update &amp; Movement Audit Log
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Perform inventory adjustments, log purchase restocks/sales, and view historical movement audit trail
        </p>
      </div>

      {toast && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* QUICK STOCK ADJUSTMENT FORM */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs max-w-3xl space-y-6">
        <h3 className="text-base font-bold text-slate-900 border-b pb-3 flex items-center gap-2">
          <Plus className="w-5 h-5 text-emerald-600" /> Adjust Stock Quantity
        </h3>

        <form onSubmit={handleAdjustSubmit} className="space-y-4 text-xs font-bold text-slate-700">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-slate-500">Select Medicine Item</label>
              <select
                value={selectedMedId}
                onChange={(e) => setSelectedMedId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              >
                {items.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.medicine?.name} (Current Stock: {i.stock_quantity} strips)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-1 text-slate-500">Adjustment Action</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setAdjustmentType('IN')}
                  className={`py-2 rounded-xl text-xs font-bold transition-all ${
                    adjustmentType === 'IN' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  + Stock In
                </button>
                <button
                  type="button"
                  onClick={() => setAdjustmentType('OUT')}
                  className={`py-2 rounded-xl text-xs font-bold transition-all ${
                    adjustmentType === 'OUT' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  - Stock Out
                </button>
                <button
                  type="button"
                  onClick={() => setAdjustmentType('ADJUST')}
                  className={`py-2 rounded-xl text-xs font-bold transition-all ${
                    adjustmentType === 'ADJUST' ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  Audit Adjust
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block mb-1 text-slate-500">Quantity Changed</label>
              <input
                type="number"
                min="1"
                value={qtyChange}
                onChange={(e) => setQtyChange(parseInt(e.target.value) || 1)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-slate-500">Reason / Note</label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              >
                <option value="Purchase Restock">Purchase Restock</option>
                <option value="Customer Sale">Customer Sale</option>
                <option value="Damaged / Expired Disposal">Damaged / Expired Disposal</option>
                <option value="Physical Audit Adjustment">Physical Audit Adjustment</option>
              </select>
            </div>

            <div>
              <label className="block mb-1 text-slate-500">Updated By</label>
              <input
                type="text"
                value={updatedBy}
                onChange={(e) => setUpdatedBy(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs shadow-md transition-all"
          >
            Submit Stock Movement Adjustment
          </button>
        </form>
      </div>

      {/* MOVEMENT AUDIT TRAIL TABLE */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
            <History className="w-5 h-5 text-emerald-600" /> Stock Movement Audit History (PostgreSQL)
          </h3>
          <span className="text-xs text-slate-400 font-semibold">Track Who, Time, Qty, &amp; Reason</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-600 uppercase text-[10px] font-extrabold tracking-wider">
                <th className="py-3 px-3">Timestamp</th>
                <th className="py-3 px-3">Medicine Brand</th>
                <th className="py-3 px-3">Type</th>
                <th className="py-3 px-3">Qty Changed</th>
                <th className="py-3 px-3">Reason</th>
                <th className="py-3 px-3">Updated By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold">
              {movements.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3 text-slate-400 text-[11px]">{m.created_at}</td>
                  <td className="py-3 px-3 font-extrabold text-slate-900">{m.medicine_name}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                        m.movement_type === 'IN'
                          ? 'bg-emerald-100 text-emerald-800'
                          : m.movement_type === 'OUT'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {m.movement_type}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-extrabold text-slate-900">{m.quantity_changed} units</td>
                  <td className="py-3 px-3 text-slate-600">{m.reason}</td>
                  <td className="py-3 px-3 text-slate-500 flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-slate-400" /> {m.updated_by}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
