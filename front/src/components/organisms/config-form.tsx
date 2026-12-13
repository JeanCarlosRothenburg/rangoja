'use client';
import { useRouter } from 'next/navigation';

type Config = {
  serviceFeePercent: number,
  maxDeliveryRadiusKm: number
}

export function ConfigForm({ config }: { config: Config }) {
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));

    await fetch('http://localhost:3001/config', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-sm">
      <label>Taxa de serviço (%)</label>
      <input name="serviceFeePercent" type="number" step="0.01" defaultValue={config.serviceFeePercent} required className="border p-2" />
      <label>Raio máximo de entrega (km)</label>
      <input name="maxDeliveryRadiusKm" type="number" step="0.1" defaultValue={config.maxDeliveryRadiusKm} required className="border p-2" />
      <button type="submit" className="border p-2">Salvar</button>
    </form>
  );
}
