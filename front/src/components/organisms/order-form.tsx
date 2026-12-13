'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '../molecules/button';
import { formatCurrency } from '@/lib/format-currency';
import { channelLabels } from '@/lib/order-channel';

type MenuItem = {
  id: string,
  name: string,
  price: number
}

type Restaurant = {
  id: string,
  name: string,
  menu: { items: MenuItem[] }
}

export function OrderForm({ restaurants }: { restaurants: Restaurant[] }) {
  const router = useRouter();
  const [restaurantId, setRestaurantId] = useState('');
  const [channel, setChannel] = useState('APP');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [address, setAddress] = useState('');
  const [distanceKm, setDistanceKm] = useState('');
  const [error, setError] = useState('');

  const restaurant = restaurants.find((r) => r.id === restaurantId);
  const items = Object.entries(quantities)
    .filter(([, quantity]) => quantity > 0)
    .map(([menuItemId, quantity]) => ({ menuItemId, quantity }));

  async function save() {
    const res = await fetch('http://localhost:3001/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ restaurantId, channel, items, address, distanceKm: Number(distanceKm) }),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.message);
    router.push(`/order/${data.id}`);
  }

  return (
    <div className="flex flex-col gap-2 max-w-sm">
      <select value={restaurantId} onChange={(e) => { setRestaurantId(e.target.value); setQuantities({}); }} className="border p-2">
        <option value="" disabled>Restaurante</option>
        {restaurants.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
      </select>
      <select value={channel} onChange={(e) => setChannel(e.target.value)} className="border p-2">
        {Object.entries(channelLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      {channel !== 'COUNTER' && (
        <>
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Endereço" className="border p-2" />
          <input value={distanceKm} onChange={(e) => setDistanceKm(e.target.value)} type="number" placeholder="Distância (km)" className="border p-2" />
        </>
      )}
      {restaurant?.menu.items.map((item) => (
        <div key={item.id} className="flex justify-between items-center gap-2">
          <span>{item.name} ({formatCurrency(item.price)})</span>
          <input
            type="number"
            min={0}
            value={quantities[item.id] ?? 0}
            onChange={(e) => setQuantities({ ...quantities, [item.id]: Number(e.target.value) })}
            className="border p-2 w-20"
          />
        </div>
      ))}
      {error && <span className="text-red-500">{error}</span>}
      <Button label="Criar pedido" onClick={save} disabled={!restaurantId || items.length === 0} />
    </div>
  );
}
