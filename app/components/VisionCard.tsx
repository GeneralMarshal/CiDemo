import React from 'react'
import { Check } from 'lucide-react'


const VisionCard = () => {
    
    return (
      <div className=' flex px-3 py-3 gap-3  w-[296px] h-[100px] rounded-xl border border-slate-400 '>
        <div className='flex items-center justify-center w-[27px] h-[27px] rounded bg-[#4f46e5] '>
          <Check className=' w-4 h-4 text-[#ffffff]'/>
        </div>
        <div className=' text-xs flex flex-col flex-1 gap-1 py-0.5'>
          <span className=' font-semibold'>
              Predictive Insights, not reactive fixes
          </span>
          <span className=' text-[#4b5563] mt-1 leading-[18px]'>
              Identify potential burnouts 60 days before traditional indicators appear
          </span>
        </div>
      </div>
    )
}

export default VisionCard
