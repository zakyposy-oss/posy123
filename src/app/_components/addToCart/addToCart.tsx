'use client'


import { Button } from '@/components/ui/button'
import { Loader, ShoppingCart } from 'lucide-react'
import React, { useState } from 'react'
import toast from 'react-hot-toast'

export default function AddToCart({productId}:{productId:string}) {
const [isLoading , setIsLoading] = useState(false)

async function addToCart() {

  try {
    setIsLoading(true)

const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`,{
  method:'POST',
  body: JSON.stringify({productId}),
  headers:{
    token:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5OTFkZjU3OTM4OWM0ZjdiMTE0MWZhOSIsIm5hbWUiOiJQb3N5Iiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NzExNjc1NzYsImV4cCI6MTc3ODk0MzU3Nn0.fiBoe4a5_xYQTVfrG_oeptN-kbNxyIAAdVnpA1UcOkc",
    'content-type':'application/json'
  }
})


const data = await res.json()
setIsLoading(false)
toast.success('product add to cart');
  } catch (error) {
 toast.error('sorry, try again');


    console.log(error);
    
  } 

}
  






  return (
    
    <Button className="flex items-center w-[90%] rounded-xl gap-2 bg-black text-white" onClick={()=>addToCart()}>
      {isLoading ? <Loader className='animate-spin'/> : <ShoppingCart/> }
    Add To Cart
  </Button> 
  )
}
