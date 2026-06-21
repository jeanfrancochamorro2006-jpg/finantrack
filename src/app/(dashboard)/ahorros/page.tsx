'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Pencil, Trash2, PiggyBank, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { useSavings } from '@/hooks/useSavings';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { MonthHeader } from '@/components/ui/MonthHeader';
import { groupByMonth } from '@/utils/groupByMonth';
import { formatCurrency, formatDate, formatDateInput } from '@/lib/formatters';
import { savingSchema, type SavingSchema } from '@/utils/validationSchemas';
import { SAVING_TYPE_LABELS } from '@/types/saving';
import type { Saving } from '@/types/saving';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function AhorrosPage() {
  const { savings, addSaving, updateSaving, deleteSaving, total } = useSavings();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Saving | null>(null);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<SavingSchema>({
    resolver: zodResolver(savingSchema),
  });

  const openAddModal = () => {
    setEditingItem(null);
    reset({ date: formatDateInput(new Date()), type: 'monthly', description: '', amount: 0 });
    setIsModalOpen(true);
  };

  const openEditModal = (item: Saving) => {
    setEditingItem(item);
    reset({ date: formatDateInput(item.date), type: item.type, description: item.description, amount: item.amount });
    setIsModalOpen(true);
  };

  const onSubmit = async (data: SavingSchema) => {
    try {
      const payload = { ...data, date: new Date(data.date) };
      if (editingItem?.id) {
        await updateSaving(editingItem.id, payload);
        toast.success('Ahorro actualizado');
      } else {
        await addSaving(payload);
        toast.success('Ahorro registrado');
      }
      setIsModalOpen(false);
    } catch {
      toast.error('Error al guardar el ahorro');
    }
  };

  // Datos para el gráfico de evolución
  const chartData = savings.slice(0, 12).reverse().map((s) => ({
    fecha: formatDate(s.date),
    monto: s.amount,
  }));

  const byType = {
    monthly: savings.filter(s => s.type === 'monthly').reduce((a, s) => a + s.amount, 0),
    emergency: savings.filter(s => s.type === 'emergency').reduce((a, s) => a + s.amount, 0),
    reserve: savings.filter(s => s.type === 'reserve').reduce((a, s) => a + s.amount, 0),
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#6B7280]">
          Total: <span className="font-semibold text-[#2563EB]">{formatCurrency(total, 'PEN')}</span>
        </p>
        <Button variant="primary" size="md" leftIcon={<Plus size={15} />} onClick={openAddModal}>
          Nuevo ahorro
        </Button>
      </div>

      {/* Resumen por tipo */}
      <div className="grid grid-cols-3 gap-3">
        {(Object.entries(byType) as [keyof typeof byType, number][]).map(([type, amount]) => (
          <Card key={type} padding="sm">
            <p className="text-xs text-[#6B7280] mb-1">{SAVING_TYPE_LABELS[type]}</p>
            <p className="text-base font-bold text-[#111827]">{formatCurrency(amount, 'PEN')}</p>
          </Card>
        ))}
      </div>

      {/* Gráfico evolución */}
      {chartData.length > 0 && (
        <Card padding="md">
          <CardHeader>
            <CardTitle>Evolución de ahorros</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="fecha" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(value) => formatCurrency(Number(value), 'PEN')} />
                <Bar dataKey="monto" name="Monto" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Lista */}
      <Card padding="none">
        {savings.length === 0 ? (
          <EmptyState
            icon={<PiggyBank size={28} />}
            title="Sin ahorros registrados"
            description="Comienza a registrar tus ahorros para ver tu evolución financiera."
            action={{ label: 'Agregar ahorro', onClick: openAddModal }}
          />
        ) : (
          <div>
            {groupByMonth(savings).map((group) => (
              <section key={group.key}>
                <MonthHeader
                  label={group.label}
                  count={group.items.length}
                  total={group.total}
                  totalClassName="text-[#2563EB]"
                />
                <div className="divide-y divide-[#F3F4F6]">
                  {group.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between px-4 py-4 hover:bg-[#F9FAFB] transition-colors sm:px-5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-[10px] bg-[#EFF6FF] flex items-center justify-center flex-shrink-0">
                          <PiggyBank size={16} className="text-[#2563EB]" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#111827] truncate">{item.description}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <Badge variant="primary">{SAVING_TYPE_LABELS[item.type]}</Badge>
                            <span className="flex items-center gap-1 text-[11px] text-[#9CA3AF] flex-shrink-0">
                              <Calendar size={10} /> {formatDate(item.date)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                        <span className="text-sm font-semibold text-[#2563EB]">
                          {formatCurrency(item.amount, 'PEN')}
                        </span>
                        <button onClick={() => openEditModal(item)} className="p-1.5 text-[#9CA3AF] hover:text-[#2563EB] hover:bg-[#EFF6FF] rounded-[6px] transition-colors" aria-label="Editar ahorro">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => item.id && deleteSaving(item.id).then(() => toast.success('Ahorro eliminado'))} className="p-1.5 text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#FEF2F2] rounded-[6px] transition-colors" aria-label="Eliminar ahorro">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); reset(); }} title={editingItem ? 'Editar ahorro' : 'Nuevo ahorro'}
        footer={
          <>
            <Button variant="secondary" size="md" onClick={() => { setIsModalOpen(false); reset(); }}>Cancelar</Button>
            <Button variant="primary" size="md" isLoading={isSubmitting} onClick={handleSubmit(onSubmit)}>
              {editingItem ? 'Guardar cambios' : 'Registrar ahorro'}
            </Button>
          </>
        }
      >
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Input label="Fecha" type="date" required error={errors.date?.message} {...register('date')} />
          <Select label="Tipo de ahorro" required error={errors.type?.message} {...register('type')}>
            <option value="monthly">Ahorro Mensual</option>
            <option value="emergency">Fondo de Emergencia</option>
            <option value="reserve">Reserva</option>
          </Select>
          <Input label="Descripción" type="text" placeholder="Ej: Ahorro de enero" required error={errors.description?.message} {...register('description')} />
          <Input label="Monto" type="number" step="0.01" min="0" placeholder="0.00" required error={errors.amount?.message} {...register('amount', { valueAsNumber: true })} />
        </form>
      </Modal>
    </div>
  );
}
