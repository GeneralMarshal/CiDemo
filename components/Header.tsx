import React from 'react'
import { Button } from './ui/button'
import Link from 'next/link'



const Header = () => {
  return (
    <div className=' w-full flex items-center px-7 py-3'>
      <div className=' flex items-center gap-1'>
        <img src="/cifrLogo.svg" alt="" className=' w-8 '/>
        <p className=' text-3xl font-semibold'>Ciyfr</p>
      </div>
      <div className=' ml-12'>
        <ul className=' flex gap-6'>
          <li>
            <Link href={""} className=' text-sm text-[#4b5563]'>Vision</Link>
          </li>
          <li>
            <Link href={""} className=' text-sm text-[#4b5563]'>Features</Link>
          </li>
          <li>
            <Link href={""} className=' text-sm text-[#4b5563]'>Solutions</Link>
          </li>
          <li>
            <Link href={""} className=' text-sm text-[#4b5563]'>Solution</Link>
          </li>
        </ul>
      </div>
      <Button className=' ml-auto px-12 py-2 text-sm font-light bg-black text-white'>
        Sign In
      </Button>
    </div>
  )
}

export default Header
