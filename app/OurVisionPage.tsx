"use client"

import React from 'react'
import VisionCard from '@/app/components/VisionCard'
import { useState } from 'react'

const OurVisionPage = () => {

    const [hovered, setHovered] = useState(false)

  return (
    
      <section className=' flex flex-col items-center h-screen py-[100px]' > 
        <div 
            className=' flex flex-col items-center h-full justify-between transition-transform  duration-700 hover:scale-120 '
            onMouseEnter={()=>{
                setHovered(true)
            }} 
            onMouseLeave={
                ()=>{
                    setHovered(false)
                }
            }
        >
            <div className=''>  
                <p className=' text-center font-semibold text-5xl mb-[70px]'>Our Vision</p>
            <div className=' flex gap-14'>
            <div className=' flex gap-1 '>
              <img src="/cifrLogo.svg" alt="" className=' w-8 h-9'/>
              <p className=' text-4xl font-semibold'>Ciyfr</p>
            </div>        
            <div className=' max-w-[490px]'>
              <p className=' font-semibold text-2xl mb-8'>
                 Our vision for the
                 <span className=' text-[#4f46e5]'>
                   {" future of work"}
                 </span>
                </p>
              <p className=' mb-8 text-[#4b5563]'>
                We believe work environments should nurture human potential, not
                deplete it. Our platform gives leaders unprecedented visibility into team
                dynamics, enabling them to create conditions where people thrive.
              </p>
              <p className=' text-[#4b5563]'>
                Through subtle patterns in communication, workload, and collaboration,
                our AI identifies emerging issues before they impact individuals or teams
                —creating a new paradigm for responsive, empathetic leadership.
              </p>
            </div>
          </div>
        </div>
        <div className={`flex justify-center gap-4 ${ hovered ? "opacity-100 translate-y-0" : " opacity-0 translate-y-10"} transform transition-all duration-700 ease-out`}>
          <VisionCard/>
          <VisionCard/>
          <VisionCard/>
        </div>
        </div>
      </section>
  )
}

export default OurVisionPage
