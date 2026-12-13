'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/molecules/button';
import Title from '@/components/atoms/title';
import Input from '@/components/atoms/input';

export default function NewRestaurantPage() {
  const [name, setName] = useState('');
  const router = useRouter();

  async function save() {
    await fetch('http://localhost:3001/restaurant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    router.push('/restaurant');
  }

  return (
    <div className="flex flex-col gap-4 p-10 max-w-md">
      <Title text="Cadastrar Restaurante" />
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nome"
      />
      <Button label="Salvar" onClick={save} disabled={!name.trim()} />
    </div>
  );
}
