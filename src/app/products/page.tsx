"use client";

import { useEffect, useState } from "react";
import getProduct from "@/api/products.api";
import ProductCard from "../_components/Navbar/productCard/productCard"; 

interface Product {
  id: string;
  title: string;
  price: number;
  imageCover: string;
}

interface ApiProduct {
  _id: string;
  title: string;
  price: number;
  imageCover: string;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await getProduct();

        const productsWithId: Product[] = res.data.map((p: ApiProduct) => ({
          id: p._id,
          title: p.title,
          price: p.price,
          imageCover: p.imageCover,
        }));

        setProducts(productsWithId);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) return <p className="text-center py-10">Loading products...</p>;
  if (products.length === 0) return <p className="text-center py-10">No products found.</p>;

  return (
    <div className="container w-4/5 mx-auto pt-5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
