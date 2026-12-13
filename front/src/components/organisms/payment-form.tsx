'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '../molecules/button';

export function PaymentForm({ orderId }: { orderId: string }) {
  const router = useRouter();
  const [provider, setProvider] = useState('PAG_FACIL');
  const [error, setError] = useState('');

  async function pay() {
    const res = await fetch(`http://localhost:3001/order/${orderId}/payment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider }),
    });
    if (!res.ok) return setError((await res.json()).message);
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-2">
      <select value={provider} onChange={(e) => setProvider(e.target.value)} className="border p-2">
        <option value="PAG_FACIL">PagFácil</option>
        <option value="BANCO_DO_VALE">Banco do Vale</option>
      </select>
      {error && <span className="text-red-500">{error}</span>}
      <Button label="Pagar" onClick={pay} />
    </div>
  );
}
