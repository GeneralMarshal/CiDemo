import React from 'react'
import BlueCard from './components/BlueCard'

const BlueBanner = () => {
  return (
    <section className='relative flex h-screen bg-[#111827] text-[#ffffff] p-[80px] overflow-hidden'>
        <div className='relative w-3/5'>
            <div className='relative text-6xl font-semibold mb-6 '>
                <img src="/icons/3stripes.svg" className=" absolute top-[-40px] left-[-30px] " alt="" />
                <span className=' text-[#4f46e5]'>Intelligent</span> features for modern teams
            </div>
            <p className=' text-base leading-8 text-[#f5f7fa] w-[70%]'>
                Our Platform analyzes patterns accrss communication, work output, and team dynamics to provide predictive insights and actionable reccomendations.
            </p>
        </div>
        <div className='no-scrollbar flex flex-col gap-4 overflow-y-scroll h'>
            <BlueCard/>
            <BlueCard/>
            <BlueCard/>
            <BlueCard/>
        </div>
      
    </section>
  )
}

export default BlueBanner
