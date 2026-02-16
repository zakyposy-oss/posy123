"use client";


interface Product {
  id: string;
  title: string;
  imageCover: string;
  price: number;
  ratingsAverage?: number;
  ratingsQuantity?: number;

  brand?: {
    name: string;
  };

  category?: {
    name: string;
  };
}
import React from "react";
import Image from "next/image";
import Link from "next/link";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import AddToCart from "../../addToCart/addToCart";

interface Product {
  id: string;
  title: string;
  imageCover: string;
  price: number;
  ratingsAverage?: number;
  ratingsQuantity?: number;

  brand?: {
    name: string;
  };

  category?: {
    name: string;
  };
}

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <Card className="rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden">

      <Link href={`/products/${product.id}`}>
        <Image
          src={product.imageCover}
          alt={product.title}
          width={500}
          height={500}
          className="h-[200] w-[80%] object-cover mx-auto cursor-pointer"
        />
      </Link>

      <CardContent className="p-3 space-y-1">
        <p className="text-xs text-gray-400">{product.brand?.name}</p>

        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-sm leading-tight cursor-pointer">
            {product.title}
          </h3>
        </Link>

        <p className="text-xs text-gray-500">{product.category?.name}</p>

        <div className="flex items-center gap-1 text-sm text-gray-600 pt-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <i
              key={index}
              className={`fa-solid fa-star ${
                index < Math.round(product.ratingsAverage || 0)
                  ? "text-yellow-300"
                  : "text-gray-300"
              }`}
            ></i>
          ))}
          <span className="text-xs">({product.ratingsQuantity})</span>
        </div>

        <p className="font-bold text-sm pt-1">
          EGP {product.price}.00
        </p>
      </CardContent>

      <CardFooter className="p-3 pt-0 flex items-center gap-2">
        <AddToCart productId={product.id} />
        <i className="fa-regular fa-heart text-lg cursor-pointer"></i>
      </CardFooter>

    </Card>
  );
}