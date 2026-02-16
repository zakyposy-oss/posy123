export default async function getProduct() {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/products", {
    next: { revalidate: 100 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const { data } = await res.json();
  return data;
}
