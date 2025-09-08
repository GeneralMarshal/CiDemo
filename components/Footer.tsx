import React from 'react'


const Footer = () => {
  return (
    <div className='w-full px-[100px]'>
        <div className=' w-full  border-b-2 border-b-[#f3f4f6] flex justify-center gap-6 py-12'>
            <ul className='text-sm w-[250px] '>
                <li className=' font-[400] text-base mb-5'>Cifr</li>
                    <ul className='text-[#6b7280]'>
                        <li className=' leading-[22px]'>
                        Transforming team performance with AI-
                        powered analytics and insights.
                    </li>
                </ul>       
            </ul>
            <ul className='text-sm w-[200px] '>
                <li className=' font-[400] text-sm mb-5'>Platform</li>
                    <ul className='text-[#6b7280] leading-7'>
                        <li className=' '>
                            Features
                        </li>
                        <li className=' '>
                            Solutions
                        </li>
                        <li className=' '>
                            Integrations
                        </li>
                        <li className=' '>
                            Security
                        </li>
                    </ul>       
            </ul>
            <ul className='text-sm w-[200px] '>
                <li className=' font-[400] text-sm mb-5'>Company</li>
                    <ul className='text-[#6b7280] leading-7'>
                        <li className=' '>
                            About Us
                        </li>
                        <li className=' '>
                            Careers
                        </li>
                        <li className=' '>
                            Blog
                        </li>
                        <li className=' '>
                            Contact
                        </li>
                    </ul>       
            </ul>
            <ul className='text-sm w-[200px] '>
                <li className=' font-[400] text-sm mb-5'>Legal</li>
                    <ul className='text-[#6b7280] leading-7'>
                        <li className=' '>
                            Privacy Policy
                        </li>
                        <li className=' '>
                            Terms of Service
                        </li>
                        <li className=' '>
                            Cookie Policy
                        </li>
                        <li className=' '>
                            GDPR Compliance
                        </li>
                    </ul>       
            </ul>
            
        </div>

        <div className=' w-full flex items-center justify-between pt-8 pb-10'>
            <div className=' text-[#9ca3af]'>
                © 2025 Ciyfr, Inc. All rights reserved.
            </div>
            <div className='flex items-center gap-3'>
               <img className="w-5 h-5" src="/icons/twitter.svg" alt="" />
               <img className="w-5 h-5" src="/icons/github.svg" alt="" />
               <img className="w-5 h-5" src="/icons/linkdln.svg" alt="" />
            </div>
        </div>
      
    </div>
  )
}

export default Footer
