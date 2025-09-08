import React from 'react'
import { Menu } from 'lucide-react'

const BlueCard = () => {
  return (
    <div className='fex flex-col w-[389px] h-[298px] bg-[#4338ca] rounded-xl p-8'>
      <div className='flex items-center mb-6 justify-center bg-[#2d1f6b] rounded-lg w-[52px] h-[52px]'>
        <Menu/>
      </div>
      <p className=' font-semibold text-3xl mb-4'>
        Predictive Analysis
      </p>
      <p className=' text-sm leading-[26px]'>
        Identify emerging patterns before they become issues. Our Ai detects subtle signs of burnouts, team friction, and productivity blockers.
      </p>
    </div>
  )
}

export default BlueCard
