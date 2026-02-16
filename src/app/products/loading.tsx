import React from 'react'

export default function Loading() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ul className='flex gap-3 items-center font-bold text-sm'>
        <li>
          <i className="fa-solid fa-s items-center mt-[200] bg-black text-white p-1 rounded-md py-1.5 px-2 text-4xl"></i>
          <span className='text-4xl font-bold'>ShopMart</span>


          
        </li>



        
      </ul>

      <div className="spinner flex justify-center  ">
        <div className="rect1"></div>
        <div className="rect2"></div>
        <div className="rect3"></div>
        <div className="rect4"></div>
        <div className="rect5"></div>
      </div>
    </div>
  )
}
