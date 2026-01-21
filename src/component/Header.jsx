import Image from 'next/image'
import React from 'react'

const Header = () => {
  return (
    <div className='absolute z-10 w-full h-[150px] md:ps-30 '>
      <Image
        src="/logoh.png"
        alt="Logo"
        width={380}
        height={80}
        priority
        className="object-contain w-[260px] md:w-[380px]"
      />
    </div>
  )
}

export default Header
