import { Brand } from '../../types/brands';
import Image from 'next/image';
import React from 'react';

export default async function Brands() {
  const res = await fetch('https://ecommerce.routemisr.com/api/v1/brands', {
    method: 'GET',
    next: { revalidate: 100 },
  });

  const { data } = await res.json();

  return (
    <div className="p-4">
      <h1 className="text-3xl p-6 font-bold mb-6">Brands</h1>

      <div className="container grid grid-cols-4 gap-4 items-center mx-auto">
        {data.map((brand: Brand) => (
          <div
            key={brand._id}
            className="border rounded-2xl p-4 hover:shadow-xl flex flex-col items-center"
          >
            <Image
              src={brand.image}
              alt={brand.name}
              width={500}
              height={500}
              className="w-32 h-32 object-contain mb-2"
            />
            <span className="font-bold">{brand.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
