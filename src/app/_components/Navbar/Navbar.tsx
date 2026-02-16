"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { useCart } from "../../../_context/CartContext";

export default function Navbar() {
  const path = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const { cartCount } = useCart(); // استخدم cartCount بدلاً من cart?.numOfCartItems

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="flex flex-col md:flex-row bg-gray-100 px-16 py-5 shadow-sm items-center justify-between">
      {/* Logo and main links */}
      <div>
        <ul className="flex gap-3 items-center font-bold text-sm">
          <li>
            <Link href={"/"} className="flex items-center gap-2">
              <div><i className="bg-black text-white py-1 px-3 w-[33] h-[33] m-[] my-[40] text-2xl rounded-xl ">S</i><span className='text-xl font-bold my-6 '>ShopMart</span></div>

            </Link>
          </li>

          <li className="px-4 py-2 hover:bg-black hover:text-white hover:rounded-xl">
            <Link className={path === "/products" ? "font-bold" : ""} href="/products">
              Products
            </Link>
          </li>
          <li className="px-4 py-2 hover:bg-black hover:text-white hover:rounded-xl">
            <Link className={path === "/brands" ? "font-bold" : ""} href="/brands">
              Brands
            </Link>
          </li>
          <li className="px-4 py-2 hover:bg-black hover:text-white hover:rounded-xl">
            <Link className={path === "/categories" ? "font-bold" : ""} href="/categories">
              Categories
            </Link>
          </li>
        </ul>
      </div>

      {/* User dropdown and cart */}
      <div className="flex gap-4 items-center relative" ref={dropdownRef}>
        {/* User dropdown */}
        <div className="relative">
          <i
            className="fa-solid fa-user cursor-pointer"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          ></i>

          {dropdownOpen && (
            <div className="absolute left-0 mt-2 w-40 bg-white border rounded shadow-lg z-50">
              <ul>
                <span className="px-2 font-bold text-sm">My Account</span>
                <hr className="mt-2 mb-2" />
                <li className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
                  <Link href="/login">Login</Link>
                </li>
                <li className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
                  <Link href="/register">Register</Link>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Cart */}
        <div className="relative cursor-pointer">
          <i className="fa-solid fa-cart-shopping text-xl"></i>
          <Badge className="absolute -top-2 -right-2 w-4 h-4 text-xs flex items-center justify-center rounded-full bg-red-500 text-white">
            {cartCount ?? 0}
          </Badge>
        </div>
      </div>
    </nav>
  );
}
