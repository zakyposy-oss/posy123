import Link from "next/link";
import React from "react";
 import { FaLocationDot, FaPhone, FaEnvelope } from "react-icons/fa6";
import  Image  from 'next/image';
// import { typeProduct } from "../../";

export default async function Categories() {
  const res = await fetch('https://ecommerce.routemisr.com/api/v1/categories', {
    method: 'GET',
    next: { revalidate: 100 },
  });

  const { data } = await res.json();

  return (
    <div className="p-4">
      {/* Categories Section */}
      <h1 className="text-3xl font-bold mb-6 p-6">Categories</h1>

      <div className="container grid grid-cols-4 gap-4 mx-auto">
        {data.map((category:Category) => (
          <Link key={category._id} href={`/categories/${category._id}`}>
            <div className="border rounded-2xl p-4 hover:shadow-md flex flex-col items-center cursor-pointer">
              <Image
                src={category.image}
                alt={category.name}
                width={500} height={500}
                className="w-[80%] h-80 object-contain mb-2"
              />
              <span className="font-bold">{category.name}</span>
            </div>
          </Link>
        ))}
      </div>




      <div className="h-[1px] bg-gray-300 my-4 mt-[5%]"></div>

      {/* Footer Section */}
      <div className="flex flex-wrap gap-10 py-12">

        {/* Column 1 */}
        <div className="flex-1 min-w-[250px]">
          <div className="flex items-center gap-2 mb-4">
            <i className="bg-black text-white py-1 px-3 text-2xl rounded-xl">S</i>
            <span className="text-xl font-bold">ShopMart</span>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Your one-stop destination for the <br />
            latest technology, fashion, and <br />
            lifestyle products. Quality <br />
            guaranteed with fast shipping and <br />
            excellent customer service.
          </p>

          <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
            <FaLocationDot />
            <span>123 Shop Street, Octoper City, DC 12345</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
            <FaPhone />
            <span>(+20) 01093333333</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <FaEnvelope />
            <span>support@shopmart.com</span>
          </div>
        </div>

        {/* Column 2 - SHOP */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="font-bold mb-4">SHOP</h3>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Electronics</h4>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Fashion</h4>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Home & Garden</h4>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Sports</h4>
          <h4 className="text-gray-600 text-sm hover:text-black cursor-pointer">Deals</h4>
        </div>

        {/* Column 3 - CUSTOMER SERVICE */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="font-bold mb-4">CUSTOMERSERVICE</h3>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Contact Us</h4>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Help Center</h4>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Track Your Order</h4>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Returns & Exchanges</h4>
          <h4 className="text-gray-600 text-sm hover:text-black cursor-pointer">Size Guide</h4>
        </div>

        {/* Column 4 - ABOUT */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="font-bold mb-4">ABOUT</h3>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">About ShopMart</h4>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Careers</h4>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Press</h4>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Investor Relations</h4>
          <h4 className="text-gray-600 text-sm hover:text-black cursor-pointer">Sustainability</h4>
        </div>

        {/* Column 5 - POLICIES */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="font-bold mb-4">POLICIES</h3>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Privacy Policy</h4>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Terms of Service</h4>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Cookie Policy</h4>
          <h4 className="text-gray-600 mb-2 text-sm hover:text-black cursor-pointer">Shipping Policy</h4>
          <h4 className="text-gray-600 text-sm hover:text-black cursor-pointer">Refund Policy</h4>
        </div>

      </div>
    </div>
  );
}