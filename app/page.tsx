import React from 'react'
import Header from '@/components/Header'
import RotatingText from '@/app/components/RotatingText'
import TextMarquee from '@/app/components/TextMarquee'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import VisionCard from '@/app/components/VisionCard'
import OurVisionPage from './OurVisionPage'
import BlueBanner from './BlueBanner'
import FlipSection from './FlipSection'
import MeasureCard from './components/MeasureCard'
import Footer from '@/components/Footer'
import Image from 'next/image'
const page = () => {
  return (
    <div>
      <Header/>
      <section className=' flex mt-16 px-7'>
        <div className=' w-1/2'>
          <div className="text-6xl w-full font-bold flex flex-col items-baseline gap-2 mb-4">
            <div>
              Your organisation's neural 
            </div>
            <div className='flex gap-6'>
              network: 
              <RotatingText />
            </div>
          </div>
          <p className='text-[#4b5563] w-[75%]'>
            Predictive intelligence that acts as your company's nervous system sensing burnout signals, forecasting productivity patterns, and building resilient teams through data-driven insights.
          </p>
          <Button className=' flex gap-2 bg-[#6366f1] h-12 w-[190px] py-2 text-sm font-light mt-16 text-[#ffffff]'>
            Book Demo
            <ArrowRight className='w-4'/>
          </Button>              
        </div>
        <div className='flex  justify-center'>
          <Image src="/images/container.png" alt="container-img" width={540} height={348} />
        </div>

      </section>
      <div className=' flex mx-7 pt-[100px] gap-4 overflow-hidden'>
          <p className=' font-semibold text-2xl whitespace-nowrap'>Backed by the best:</p>
          <TextMarquee/>
      </div>
      <OurVisionPage/>
      <BlueBanner/>
      <FlipSection/>
      <section className=' h-[80vh] flex flex-col items-center bg-[linear-gradient(180deg,rgba(238,242,255,0.3)_0%,#ffffff_100%)]'>
        <p className=' font-semibold text-3xl mb-5 mt-24'>Measurable results that transforms organizations</p>
        <p className='text-center text-[#4b5563] max-w-[750px] mb-16'>Our customers report significant improvements across key organizational health metrics after implementing Ciyfr.</p>
        <div className=' flex gap-4'>
          <MeasureCard/>
          <MeasureCard/>
          <MeasureCard/>
        </div>
      </section>
      <section className=' h-[70vh] bg-slate-100 text-[#ffffff] flex items-center px-5 py-16'>
        <div className='flex flex-col items-center h-full rounded-2xl w-full bg-[radial-gradient(circle,#000000_0%,#000000_25%,#0a0d0f_25%,#0a0d0f_50%,#141a1f_50%,#141a1f_75%,#1f2933_75%,#1f2933_100%)]'>
          <p className=' text-4xl mb-5 mt-24'>Ready to transform your team?</p>
          <p className=' max-w-[600px] text-center mb-4'>Join thousands of forward-thinking organizations creating healthier, more productive workplaces with Ciyfr.</p>
          <Button className=' bg-[#6366f1] h-13 w-[194px]'>
            Book Demo
            <ArrowRight className=' h-4 w-4 '/>
          </Button>
        </div>
      </section>
      <Footer/>
    </div>
  )
}

export default page
