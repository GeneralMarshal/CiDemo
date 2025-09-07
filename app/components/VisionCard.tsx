import React from 'react'


const VisionCard = () => {
    
    return (
      <div className=' flex px-2 py-2 gap-2  w-[296px] h-[100px] rounded-xl border border-slate-400 '>
        <div className='flex items-center justify-center w-[27px] h-[27px] rounded bg-[#4f46e5] '>
        </div>
        <div className=' text-sm flex flex-col flex-1 gap-1 py-0.5'>
          <span className=' font-semibold'>
              Predictive Insights, not reactive fixes
          </span>
          <span className=' text-[#4b5563]'>
              Identify potential burnouts 60 days before traditional indicators appear
          </span>
        </div>
      </div>
    )
}

export default VisionCard
