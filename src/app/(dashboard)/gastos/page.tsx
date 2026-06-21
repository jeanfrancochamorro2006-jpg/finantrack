'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Pencil, Trash2, TrendingDown, Calendar, Tag } from 'lucide-react';
import { toast } from 'sonner';
import { useLiveQuery } from 'dexie-react-hooks';
import db from '@/db';
import { useExpenses } from '@/hooks/useExpenses';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { EmptyState } from '@/components/ui/EmptyState';
import { MonthHeader } from '@/components/ui/MonthHeader';
import { groupByMonth } from '@/utils/groupByMonth';
import { formatCurrency, formatDate, formatDateInput } from '@/lib/formatters';
import { transactionSchema, type TransactionSchema } from '@/utils/validationSchemas';
import type { Expense } from '@/types/transaction';

export default function GastosPage() {
  const { user } = useAuth();
  const { expenses, addExpense, updateExpense, deleteExpense, total } = useExpenses();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Expense | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const categories = useLiveQuery(
    async () => {
      if (!user?.id) return [];
      return db.categories.where({ userId: user.id, type: 'expense' }).toArray();
    },
    [user?.id],
    []
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TransactionSchema>({
    resolver: zodResolver(transactionSchema),
  });

  const openAddModal = () => {
    setEditingItem(null);
    reset({ date: formatDateInput(new Date()), category: '', description: '', amount: 0 });
    setIsModalOpen(true);
  };

  const openEditModal = (item: Expense) => {
    setEditingItem(item);
    reset({ date: formatDateInput(item.date), category: item.category, description: item.description, amount: item.amount });
    setIsModalOpen(true);
  };

  const onSubmit = async (data: TransactionSchema) => {
    try {
      const payload = { ...data, date: new Date(data.date) };
      if (editingItem?.id) {
        await updateExpense(editingItem.id, payload);
        toast.success('Gasto actualizado');
      } else {
        await addExpense(payload);
        toast.success('Gasto registrado');
      }
      setIsModalOpen(false);
      reset();
    } catch {
      toast.error('Error al guardar el gasto');
    }
  };

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    try {
      await deleteExpense(id);
      toast.success('Gasto eliminado');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#6B7280]">
          Total: <span className="font-semibold text-[#EF4444]">{formatCurrency(total, 'PEN')}</span>
        </p>
        <Button variant="primary" size="md" leftIcon={<Plus size={15} />} onClick={openAddModal}>
          Nuevo gasto
        </Button>
      </div>

      <Card padding="none">
        {expenses.length === 0 ? (
          <EmptyState
            icon={<TrendingDown size={28} />}
            title="Sin gastos registrados"
            description="Registra tus gastos para controlar en qué estás gastando tu dinero."
            action={{ label: 'Agregar gasto', onClick: openAddModal }}
          />
        ) : (
          <div>
            {groupByMonth(expenses).map((group) => (
              <section key={group.key}>
                <MonthHeader
                  label={group.label}
                  count={group.items.length}
                  total={group.total}
                  sign="-"
                  totalClassName="text-[#EF4444]"
                />
                <div className="divide-y divide-[#F3F4F6]">
                  {group.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between px-4 py-4 hover:bg-[#F9FAFB] transition-colors sm:px-5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-[10px] bg-[#FEF2F2] flex items-center justify-center flex-shrink-0">
                          <TrendingDown size={16} className="text-[#EF4444]" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#111827] truncate">{item.description}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="flex items-center gap-1 text-[11px] text-[#9CA3AF] truncate">
                              <Tag size={10} /> {item.category}
                            </span>
                            <span className="text-[#E5E7EB]">·</span>
                            <span className="flex items-center gap-1 text-[11px] text-[#9CA3AF] flex-shrink-0">
                              <Calendar size={10} /> {formatDate(item.date)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                        <span className="text-sm font-semibold text-[#EF4444]">
                          -{formatCurrency(item.amount, 'PEN')}
                        </span>
                        <button
                          onClick={() => openEditModal(item)}
                          className="p-1.5 text-[#9CA3AF] hover:text-[#2563EB] hover:bg-[#EFF6FF] rounded-[6px] transition-colors"
                          aria-label="Editar gasto"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => item.id && handleDelete(item.id)}
                          disabled={deletingId === item.id}
                          className="p-1.5 text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#FEF2F2] rounded-[6px] transition-colors disabled:opacity-50"
                          aria-label="Eliminar gasto"
                        >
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

      <Modal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); reset(); }}
        title={editingItem ? 'Editar gasto' : 'Nuevo gasto'}
        footer={
          <>
            <Button variant="secondary" size="md" onClick={() => { setIsModalOpen(false); reset(); }}>
              Cancelar
            </Button>
            <Button variant="danger" size="md" isLoading={isSubmitting} onClick={handleSubmit(onSubmit)}>
              {editingItem ? 'Guardar cambios' : 'Registrar gasto'}
            </Button>
          </>
        }
      >
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Input label="Fecha" type="date" required error={errors.date?.message} {...register('date')} />
          <Select label="Categoría" required placeholder="Selecciona categoría" error={errors.category?.message} {...register('category')}>
            {categories?.map((cat) => (
              <option key={cat.id} value={cat.name}>{cat.name}</option>
            ))}
          </Select>
          <Input label="Descripción" type="text" placeholder="Ej: Compras del mercado" required error={errors.description?.message} {...register('description')} />
          <Input label="Monto" type="number" step="0.01" min="0" placeholder="0.00" required error={errors.amount?.message} {...register('amount', { valueAsNumber: true })} />
        </form>
      </Modal>
    </div>
  );
}
