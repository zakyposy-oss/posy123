"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import AddToCart from "../../_components/addToCart/addToCart";

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  imageCover: string;
  brand?: { name: string };
  category?: { name: string };
  ratingsQuantity?: number;
}

interface ProductDetailsProps {
  params: { id: string };
}

export default function ProductDetails({ params }: ProductDetailsProps) {
  const { id } = params;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(
          `https://ecommerce.routemisr.com/api/v1/products/${id}`
        );
        const { data } = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p className="text-center my-10">Loading...</p>;
  if (!product) return <p className="text-center my-10">Product not found</p>;

  return (
    <div className="container flex my-20 border-2 w-3/5 mx-auto">
      {/* صورة المنتج */}
      <div className="w-1/2">
        <Image
          src={product.imageCover}
          alt={product.title}
          width={500}
          height={500}
          className="object-cover"
        />
      </div>

      {/* تفاصيل المنتج */}
      <div className="w-1/2 flex flex-col gap-5 p-5">
        <h1 className="text-gray-500">{product.brand?.name}</h1>
        <h2 className="text-sm font-bold pb-5">{product.title}</h2>
        <p className="pb-5">{product.description}</p>
        <h3 className="text-gray-500 text-sm">{product.category?.name}</h3>

        {/* النجوم */}
        <div className="flex items-center gap-1 mb-6">
          {Array.from({ length: 5 }).map((_, idx) => (
            <i key={idx} className="fa-solid fa-star text-yellow-300"></i>
          ))}
          <span>{product.ratingsQuantity}</span>
        </div>

        <h5 className="font-bold">EGP {product.price}.00</h5>

        {/* الأزرار */}
        <div className="mt-5 flex items-center gap-3">
          <AddToCart productId={product.id} />
          <i className="fa-regular fa-heart text-xl cursor-pointer"></i>
        </div>
      </div>
    </div>
  );
}
