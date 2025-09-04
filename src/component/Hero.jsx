import React from 'react'
import headphone from "../assets/headphone.png"

export default function Hero() {
  return (
    <div className="w-full h-[80vh] flex justify-center relative overflow-hidden bg-[#0E0E0E]">
      <div className="container flex">
        
        
        <div className="w-[398px] mt-[135px] space-y-4 h-[346px]">
          <p className="w-[400px] text-[14px] uppercase text-[#C4C4C4] tracking-[0.5rem] mb-4">
            NEW PRODUCT
          </p>
          <p className="text-4xl mb-4">XX99 Mark II HEADPHONES</p>
          <p className="text-[#C4C4C4] w-[349px] mb-8">
            Experience natural, lifelike audio and exceptional build quality made
            for the passionate music enthusiast.
          </p>
          <button className="bg-[#D87D4A] text-white px-6 py-3 uppercase text-sm font-semibold">
            See Product
          </button>
        </div>

        
        <div className="relative flex-1">
          <img
            src={headphone}
            alt="headphones"
            className="w-[590px] absolute left-[150px] -top-10"
          />
        </div>
      </div>
    </div>
  )
}
