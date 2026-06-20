import db from '@/db';

// ─── Exportar ─────────────────────────────────────────────────────────────────

export async function exportBackup(userId: number): Promise<void> {
  const [user, incomes, expenses, savings, goals, categories] = await Promise.all([
    db.users.get(userId),
    db.incomes.where('userId').equals(userId).toArray(),
    db.expenses.where('userId').equals(userId).toArray(),
    db.savings.where('userId').equals(userId).toArray(),
    db.goals.where('userId').equals(userId).toArray(),
    db.categories.where('userId').equals(userId).toArray(),
  ]);

  const backup = {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    user: user ? { ...user, passwordHash: undefined } : null,
    data: { incomes, expenses, savings, goals, categories },
  };

  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `finantrack-backup-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ─── Importar ─────────────────────────────────────────────────────────────────

export async function importBackup(
  file: File,
  userId: number
): Promise<{ imported: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const content = e.target?.result as string;
        const backup = JSON.parse(content);

        if (!backup.data) throw new Error('Formato de respaldo inválido.');

        let imported = 0;

        // Importar limpiando IDs para evitar conflictos, asignando userId actual
        const withUser = <T extends { id?: number; userId?: number }>(items: T[]) =>
          items.map(({ id: _id, userId: _uid, ...rest }) => ({ ...rest, userId })) as Omit<T, 'id'>[];

        if (backup.data.incomes?.length) {
          await db.incomes.bulkAdd(withUser(backup.data.incomes) as any);
          imported += backup.data.incomes.length;
        }
        if (backup.data.expenses?.length) {
          await db.expenses.bulkAdd(withUser(backup.data.expenses) as any);
          imported += backup.data.expenses.length;
        }
        if (backup.data.savings?.length) {
          await db.savings.bulkAdd(withUser(backup.data.savings) as any);
          imported += backup.data.savings.length;
        }
        if (backup.data.goals?.length) {
          await db.goals.bulkAdd(withUser(backup.data.goals) as any);
          imported += backup.data.goals.length;
        }
        if (backup.data.categories?.length) {
          await db.categories.bulkAdd(withUser(backup.data.categories) as any);
        }

        resolve({ imported });
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error('Error al leer el archivo.'));
    reader.readAsText(file);
  });
}
