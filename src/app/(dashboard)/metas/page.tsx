'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Pencil, Trash2, Target, Calendar, CheckCircle2, PauseCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useGoals } from '@/hooks/useGoals';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { formatCurrency, formatDate, formatDateInput } from '@/lib/formatters';
import { goalSchema, type GoalSchema } from '@/utils/validationSchemas';
import { calculateGoalProgress, estimateMonthsToGoal } from '@/utils/financialUtils';
import { useSavings } from '@/hooks/useSavings';
import type { Goal, GoalStatus } from '@/types/goal';

const STATUS_LABEL: Record<GoalStatus, string> = {
  active: 'Activa',
  completed: 'Completada',
  paused: 'Pausada',
};

const STATUS_BADGE: Record<GoalStatus, 'success' | 'primary' | 'secondary'> = {
  active: 'primary',
  completed: 'success',
  paused: 'secondary',
};

export default function MetasPage() {
  const { user } = useAuth();
  const { goals, addGoal, updateGoal, deleteGoal } = useGoals();
  const { total: totalSavings } = useSavings();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Goal | null>(null);

  const avgMonthlySavings = totalSavings / 6; // Estimado últimos 6 meses

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<GoalSchema>({
    resolver: zodResolver(goalSchema),
    defaultValues: { status: 'active', currentAmount: 0 },
  });

  const openAddModal = () => {
    setEditingItem(null);
    reset({ name: '', targetAmount: 0, currentAmount: 0, targetDate: '', description: '', status: 'active' });
    setIsModalOpen(true);
  };

  const openEditModal = (item: Goal) => {
    setEditingItem(item);
    reset({
      name: item.name,
      targetAmount: item.targetAmount,
      currentAmount: item.currentAmount,
      targetDate: formatDateInput(item.targetDate),
      description: item.description,
      status: item.status,
    });
    setIsModalOpen(true);
  };

  const onSubmit = async (data: GoalSchema) => {
    try {
      const payload = { ...data, targetDate: new Date(data.targetDate), description: data.description ?? '' };
      if (editingItem?.id) {
        await updateGoal(editingItem.id, payload);
        toast.success('Meta actualizada');
      } else {
        await addGoal(payload);
        toast.success('Meta creada');
      }
      setIsModalOpen(false);
    } catch {
      toast.error('Error al guardar la meta');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#6B7280]">
          {goals.length} meta{goals.length !== 1 ? 's' : ''} registrada{goals.length !== 1 ? 's' : ''}
        </p>
        <Button variant="primary" size="md" leftIcon={<Plus size={15} />} onClick={openAddModal}>
          Nueva meta
        </Button>
      </div>

      {goals.length === 0 ? (
        <Card>
          <EmptyState
            icon={<Target size={28} />}
            title="Sin metas financieras"
            description="Define tus metas de ahorro para alcanzar tus sueños financieros."
            action={{ label: 'Crear primera meta', onClick: openAddModal }}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {goals.map((goal) => {
            const progress = calculateGoalProgress(goal.currentAmount, goal.targetAmount);
            const monthsLeft = estimateMonthsToGoal(goal.currentAmount, goal.targetAmount, avgMonthlySavings);

            return (
              <Card key={goal.id} padding="md">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-[#111827] truncate">{goal.name}</h3>
                    {goal.description && (
                      <p className="text-xs text-[#9CA3AF] mt-0.5 line-clamp-1">{goal.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 ml-3 flex-shrink-0">
                    <Badge variant={STATUS_BADGE[goal.status]}>{STATUS_LABEL[goal.status]}</Badge>
                    <button onClick={() => openEditModal(goal)} className="p-1.5 text-[#9CA3AF] hover:text-[#2563EB] hover:bg-[#EFF6FF] rounded-[6px] transition-colors">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => goal.id && deleteGoal(goal.id).then(() => toast.success('Meta eliminada'))} className="p-1.5 text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#FEF2F2] rounded-[6px] transition-colors">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                {/* Montos */}
                <div className="flex items-end justify-between mb-3">
                  <div>
                    <p className="text-xs text-[#9CA3AF]">Alcanzado</p>
                    <p className="text-lg font-bold text-[#111827]">{formatCurrency(goal.currentAmount, user?.currency)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#9CA3AF]">Objetivo</p>
                    <p className="text-sm font-semibold text-[#6B7280]">{formatCurrency(goal.targetAmount, user?.currency)}</p>
                  </div>
                </div>

                {/* Progress */}
                <ProgressBar
                  value={progress}
                  size="md"
                  showLabel
                  color={progress >= 100 ? 'success' : progress > 50 ? 'primary' : 'warning'}
                />

                {/* Footer */}
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#F3F4F6]">
                  <span className="flex items-center gap-1 text-[11px] text-[#9CA3AF]">
                    <Calendar size={11} /> {formatDate(goal.targetDate)}
                  </span>
                  {monthsLeft !== null && monthsLeft > 0 && (
                    <span className="text-[11px] text-[#6B7280]">
                      ~{monthsLeft} meses restantes
                    </span>
                  )}
                  {progress >= 100 && (
                    <span className="flex items-center gap-1 text-[11px] text-[#22C55E] font-medium">
                      <CheckCircle2 size={12} /> Completada
                    </span>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); reset(); }} title={editingItem ? 'Editar meta' : 'Nueva meta financiera'}
        footer={
          <>
            <Button variant="secondary" size="md" onClick={() => { setIsModalOpen(false); reset(); }}>Cancelar</Button>
            <Button variant="primary" size="md" isLoading={isSubmitting} onClick={handleSubmit(onSubmit)}>
              {editingItem ? 'Guardar cambios' : 'Crear meta'}
            </Button>
          </>
        }
      >
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Input label="Nombre de la meta" type="text" placeholder="Ej: Fondo de emergencia" required error={errors.name?.message} {...register('name')} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Monto objetivo" type="number" step="0.01" min="0" placeholder="0.00" required error={errors.targetAmount?.message} {...register('targetAmount', { valueAsNumber: true })} />
            <Input label="Monto actual" type="number" step="0.01" min="0" placeholder="0.00" error={errors.currentAmount?.message} {...register('currentAmount', { valueAsNumber: true })} />
          </div>
          <Input label="Fecha objetivo" type="date" required error={errors.targetDate?.message} {...register('targetDate')} />
          <Select label="Estado" error={errors.status?.message} {...register('status')}>
            <option value="active">Activa</option>
            <option value="paused">Pausada</option>
            <option value="completed">Completada</option>
          </Select>
          <Input label="Descripción (opcional)" type="text" placeholder="Ej: Para viaje a Europa" error={errors.description?.message} {...register('description')} />
        </form>
      </Modal>
    </div>
  );
}
