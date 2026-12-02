'use client';

import React, { useState, useEffect } from 'react';
import { Ticket } from '@/types/ticket';
import {
  X,
  Award,
  Trophy,
  RotateCcw,
  AlertTriangle,
  User,
  Phone,
  FileText,
  ShieldCheck,
} from 'lucide-react';

export type AdminStatusModalIntent = 'librar' | 'unlibrar' | 'release';

interface LibrarBoletaModalProps {
  isOpen: boolean;
  intent: AdminStatusModalIntent;
  ticket: Ticket | null;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: (payload: {
    numero: string;
    action: AdminStatusModalIntent;
    librarMode?: 'comision' | 'anticipo';
    reason?: string;
    nombre?: string;
    telefono?: string;
  }) => void;
}

export const LibrarBoletaModal: React.FC<LibrarBoletaModalProps> = ({
  isOpen,
  intent,
  ticket,
  isSubmitting,
  onClose,
  onConfirm,
}) => {
  const [librarMode, setLibrarMode] = useState<'comision' | 'anticipo'>('comision');
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [reason, setReason] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (ticket && isOpen) {
      setLibrarMode('comision');
      setNombre(ticket.nombre || '');
      setTelefono(ticket.telefono || '');
      setReason('');
      setLocalError(null);
    }
  }, [ticket, isOpen, intent]);

  if (!isOpen || !ticket) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (intent === 'librar' && !nombre.trim()) {
      setLocalError('Ingresa el nombre del titular que quedará con la boleta librada.');
      return;
    }

    onConfirm({
      numero: ticket.numero,
      action: intent,
      librarMode: intent === 'librar' ? librarMode : undefined,
      reason: reason.trim() || undefined,
      nombre: intent === 'librar' ? nombre.trim() : undefined,
      telefono: intent === 'librar' ? telefono.trim() : undefined,
    });
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-2xl text-slate-900">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onClose}
          className="absolute top-5 right-5 rounded-full p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {intent === 'librar' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 border border-indigo-200">
                <Award className="h-6 w-6" />
              </div>
              <div className="pr-6">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Librar Boleta #{ticket.numero}
                </h2>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  La boleta quedará activa todo el año sin entrar en mora y{' '}
                  <strong className="text-slate-900">sin sumar dinero falso</strong> al Total Recaudado.
                </p>
              </div>
            </div>

            {localError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-medium text-rose-800 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
                <span>{localError}</span>
              </div>
            )}

            {/* Datos del titular */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nombre completo del titular *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => {
                      setNombre(e.target.value);
                      setLocalError(null);
                    }}
                    placeholder="Ej. María Fernanda López"
                    className="w-full rounded-xl bg-white pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-900 border border-slate-200 focus:outline-none focus:border-indigo-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Celular WhatsApp o municipio (opcional)
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    placeholder="Ej. 3001234567 o PELAYA"
                    className="w-full rounded-xl bg-white pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-900 border border-slate-200 focus:outline-none focus:border-indigo-600"
                  />
                </div>
              </div>
            </div>

            {/* Tipo de exoneración */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-800">
                ¿Por qué motivo se libra esta boleta?
              </label>

              <button
                type="button"
                onClick={() => setLibrarMode('comision')}
                className={`w-full text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                  librarMode === 'comision'
                    ? 'bg-indigo-50/70 border-2 border-indigo-600 shadow-2xs'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-indigo-600" />
                    Comisión / Referidos / Cortesía (No paga cuotas)
                  </span>
                  <span
                    className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                      librarMode === 'comision' ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'
                    }`}
                  >
                    {librarMode === 'comision' && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  Exonera las cuotas pendientes sin alterar lo que se haya recaudado antes (si tenía $0 abonados, se mantiene en $0).
                </p>
              </button>

              <button
                type="button"
                onClick={() => setLibrarMode('anticipo')}
                className={`w-full text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                  librarMode === 'anticipo'
                    ? 'bg-amber-50/70 border-2 border-amber-500 shadow-2xs'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <Trophy className="h-4 w-4 text-amber-600" />
                    Ganador de Anticipo (Cláusula 5 — Devolución)
                  </span>
                  <span
                    className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                      librarMode === 'anticipo' ? 'border-amber-600 bg-amber-600' : 'border-slate-300'
                    }`}
                  >
                    {librarMode === 'anticipo' && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  Como se le devuelve al ganador lo consignado a la fecha, deja su abono neto en caja en{' '}
                  <strong>$0 COP</strong> y la boleta saldada por el resto del año.
                </p>
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nota u observación en Google Sheets (opcional)
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Ej. Comisión por vender 10 boletas / Anticipo Boyacá"
                  className="w-full rounded-xl bg-slate-50 pl-9 pr-3 py-2 text-xs text-slate-900 border border-slate-200 focus:bg-white focus:outline-none focus:border-indigo-600"
                />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={onClose}
                className="rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 px-5 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Award className="h-4 w-4" />
                <span>{isSubmitting ? 'Guardando...' : `Confirmar y Librar #${ticket.numero}`}</span>
              </button>
            </div>
          </form>
        )}

        {intent === 'unlibrar' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 border border-amber-200">
                <RotateCcw className="h-5 w-5" />
              </div>
              <div className="pr-6">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Revertir estado Librada · #{ticket.numero}
                </h2>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  La boleta de <strong className="text-slate-900">{ticket.nombre || 'este titular'}</strong> dejará de
                  estar exonerada y volverá a evaluarse según las cuotas pagadas que tenga registradas.
                </p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={onClose}
                className="rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 px-5 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                {isSubmitting ? 'Revirtiendo...' : 'Sí, quitar estado Librada'}
              </button>
            </div>
          </form>
        )}

        {intent === 'release' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 border border-rose-200">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div className="pr-6">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Liberar Boleta #{ticket.numero} (Dejar Disponible)
                </h2>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Esta acción borrará a <strong className="text-slate-900">{ticket.nombre || 'su titular actual'}</strong>{' '}
                  y pondrá el número <strong className="text-emerald-700">Disponible</strong> en el tablero público para
                  que otra persona pueda comprarlo.
                </p>
              </div>
            </div>

            {(ticket.totalAbonado || 0) > 0 && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
                <strong>Atención:</strong> Esta boleta registra{' '}
                <strong className="font-mono">${(ticket.totalAbonado || 0).toLocaleString('es-CO')} COP</strong>{' '}
                abonados. Al liberarla a Disponible, sus cuotas en la fila volverán a cero para el nuevo comprador.
              </div>
            )}

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={onClose}
                className="rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 px-5 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                {isSubmitting ? 'Liberando...' : `Sí, dejar #${ticket.numero} Disponible`}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
