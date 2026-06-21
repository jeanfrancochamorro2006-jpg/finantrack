'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Pencil, Trash2, Target, Calendar, CheckCircle2, PiggyBank, ArrowDownToLine } from 'lucide-react';
import { toast } from 'sonner';
import { useGoals } from '@/hooks/useGoals';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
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
  const { goals, addGoal, updateGoal, deleteGoal, contribute, totalAllocated } = useGoals();
  const { total: totalSavings } = useSavings();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Goal | null>(null);

  // Aporte desde ahorros
  const [aporteGoal, setAporteGoal] = useState<Goal | null>(null);
  const [aporteAmount, setAporteAmount] = useState('');

  // Ahorro que aún no está asignado a ninguna meta
  const available = Math.max(0, totalSavings - totalAllocated);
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
        await addGoal({ ...payload, currentAmount: 0 }); // las metas se financian aportando desde ahorros
        toast.success('Meta creada');
      }
      setIsModalOpen(false);
    } catch {
      toast.error('Error al guardar la meta');
    }
  };

  // ── Aporte ──────────────────────────────────────────────────────────────
  const remainingToGoal = aporteGoal
    ? Math.max(0, aporteGoal.targetAmount - aporteGoal.currentAmount)
    : 0;
  const maxAporte = Math.min(available, remainingToGoal);
  const aporteValue = parseFloat(aporteAmount) || 0;
  const aporteValid = aporteValue > 0 && aporteValue <= maxAporte;

  const openAporte = (goal: Goal) => {
    setAporteGoal(goal);
    setAporteAmount('');
  };

  const handleAporte = async () => {
    if (!aporteGoal || !aporteValid) return;
    try {
      await contribute(aporteGoal, aporteValue);
      const completed = aporteGoal.currentAmount + aporteValue >= aporteGoal.targetAmount;
      toast.success(
        completed
          ? `🎉 ¡Meta "${aporteGoal.name}" completada!`
          : `Aportaste ${formatCurrency(aporteValue, 'PEN')} a "${aporteGoal.name}"`
      );
      setAporteGoal(null);
      setAporteAmount('');
    } catch {
      toast.error('No se pudo registrar el aporte');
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

      {/* Ahorro disponible para metas */}
      <Card padding="md" className="border-[#BFDBFE] bg-gradient-to-r from-[#EFF6FF] to-[#F0FDFA]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-[12px] bg-white text-[#2563EB] shadow-sm">
              <PiggyBank size={22} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#6B7280]">Ahorro disponible para metas</p>
              <p className="text-xl font-bold text-[#111827]">{formatCurrency(available, 'PEN')}</p>
            </div>
          </div>
          <div className="hidden text-right sm:block">
            <p className="text-[11px] text-[#9CA3AF]">Ahorrado: {formatCurrency(totalSavings, 'PEN')}</p>
            <p className="text-[11px] text-[#9CA3AF]">En metas: {formatCurrency(totalAllocated, 'PEN')}</p>
          </div>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-[#6B7280]">
          Es el dinero de tus <strong>ahorros</strong> que aún no asignaste a ninguna meta. Usa
          “Aportar” para moverlo a una meta cuando quieras.
        </p>
      </Card>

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
            const isFull = goal.currentAmount >= goal.targetAmount;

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
                    <button onClick={() => openEditModal(goal)} className="p-1.5 text-[#9CA3AF] hover:text-[#2563EB] hover:bg-[#EFF6FF] rounded-[6px] transition-colors" aria-label="Editar meta">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => goal.id && deleteGoal(goal.id).then(() => toast.success('Meta eliminada'))} className="p-1.5 text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#FEF2F2] rounded-[6px] transition-colors" aria-label="Eliminar meta">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                {/* Montos */}
                <div className="flex items-end justify-between mb-3">
                  <div>
                    <p className="text-xs text-[#9CA3AF]">Alcanzado</p>
                    <p className="text-lg font-bold text-[#111827]">{formatCurrency(goal.currentAmount, 'PEN')}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#9CA3AF]">Objetivo</p>
                    <p className="text-sm font-semibold text-[#6B7280]">{formatCurrency(goal.targetAmount, 'PEN')}</p>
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
                  {isFull ? (
                    <span className="flex items-center gap-1 text-[11px] text-[#22C55E] font-medium">
                      <CheckCircle2 size={12} /> Completada
                    </span>
                  ) : monthsLeft !== null && monthsLeft > 0 ? (
                    <span className="text-[11px] text-[#6B7280]">~{monthsLeft} meses restantes</span>
                  ) : null}
                </div>

                {/* Aportar */}
                {!isFull && (
                  <Button
                    variant="secondary"
                    size="sm"
                    fullWidth
                    className="mt-3"
                    leftIcon={<ArrowDownToLine size={14} />}
                    disabled={available <= 0}
                    onClick={() => openAporte(goal)}
                  >
                    {available <= 0 ? 'Sin ahorro disponible' : 'Aportar desde ahorros'}
                  </Button>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* Modal crear/editar */}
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
          {editingItem ? (
            <div className="grid grid-cols-2 gap-3">
              <Input label="Monto objetivo" type="number" step="0.01" min="0" placeholder="0.00" required error={errors.targetAmount?.message} {...register('targetAmount', { valueAsNumber: true })} />
              <Input label="Monto actual" type="number" step="0.01" min="0" placeholder="0.00" hint="Ajuste manual" error={errors.currentAmount?.message} {...register('currentAmount', { valueAsNumber: true })} />
            </div>
          ) : (
            <Input label="Monto objetivo" type="number" step="0.01" min="0" placeholder="0.00" required hint="Empieza en S/ 0 — luego aportas desde tus ahorros" error={errors.targetAmount?.message} {...register('targetAmount', { valueAsNumber: true })} />
          )}
          <Input label="Fecha objetivo" type="date" required error={errors.targetDate?.message} {...register('targetDate')} />
          <Select label="Estado" error={errors.status?.message} {...register('status')}>
            <option value="active">Activa</option>
            <option value="paused">Pausada</option>
            <option value="completed">Completada</option>
          </Select>
          <Input label="Descripción (opcional)" type="text" placeholder="Ej: Para viaje a Europa" error={errors.description?.message} {...register('description')} />
        </form>
      </Modal>

      {/* Modal aportar desde ahorros */}
      <Modal
        isOpen={aporteGoal !== null}
        onClose={() => { setAporteGoal(null); setAporteAmount(''); }}
        title={aporteGoal ? `Aportar a "${aporteGoal.name}"` : 'Aportar'}
        footer={
          <>
            <Button variant="secondary" size="md" onClick={() => { setAporteGoal(null); setAporteAmount(''); }}>Cancelar</Button>
            <Button variant="primary" size="md" disabled={!aporteValid} onClick={handleAporte}>
              Aportar {aporteValue > 0 ? formatCurrency(aporteValue, 'PEN') : ''}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          {/* Resumen */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[10px] bg-[#EFF6FF] px-3 py-2.5">
              <p className="text-[11px] text-[#6B7280]">Ahorro disponible</p>
              <p className="text-base font-bold text-[#2563EB]">{formatCurrency(available, 'PEN')}</p>
            </div>
            <div className="rounded-[10px] bg-[#F9FAFB] px-3 py-2.5">
              <p className="text-[11px] text-[#6B7280]">Falta para la meta</p>
              <p className="text-base font-bold text-[#111827]">{formatCurrency(remainingToGoal, 'PEN')}</p>
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-medium text-[#374151]">Monto a aportar</label>
              <button
                type="button"
                onClick={() => setAporteAmount(String(maxAporte))}
                className="text-[11px] font-medium text-[#2563EB] hover:underline"
              >
                Aportar todo ({formatCurrency(maxAporte, 'PEN')})
              </button>
            </div>
            <Input
              type="number"
              step="0.01"
              min="0"
              max={maxAporte}
              placeholder="0.00"
              value={aporteAmount}
              onChange={(e) => setAporteAmount(e.target.value)}
              error={aporteValue > maxAporte ? `Máximo ${formatCurrency(maxAporte, 'PEN')}` : undefined}
            />
            <p className="mt-1.5 text-[11px] text-[#9CA3AF]">
              Este monto se descontará de tu ahorro disponible y se sumará a la meta.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
