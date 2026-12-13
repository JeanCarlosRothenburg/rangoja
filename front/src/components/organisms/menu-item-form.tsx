'use client';
import { useRouter } from 'next/navigation';

export function MenuItemForm({ restaurantId }: { restaurantId: string }) {
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    await fetch(`http://localhost:3001/restaurant/${restaurantId}/menu/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    form.reset();
    router.push(`/restaurant/${restaurantId}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-sm">
      <input name="name" placeholder="Nome" required className="border p-2" />
      <input name="description" placeholder="Descrição" className="border p-2" />
      <input name="price" placeholder="Preço (ex: 12,90)" inputMode="decimal" pattern="^\d+([.,]\d{1,2})?$" title="Use até 2 casas decimais, ex.: 12,90" required className="border p-2" />
      <select name="category" required defaultValue="" className="border p-2">
        <option value="" disabled>Categoria</option>
        <option value="STARTER">Entrada</option>
        <option value="MAIN">Prato principal</option>
        <option value="DESSERT">Sobremesa</option>
        <option value="DRINK">Bebida</option>
      </select>
      <input name="preparationTime" type="number" placeholder="Tempo de preparo (min)" required className="border p-2" />
      <button type="submit" className="border p-2">Adicionar</button>
    </form>
  );
}
