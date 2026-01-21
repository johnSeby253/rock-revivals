import Image from 'next/image'
import React from 'react'

const Header = () => {
  return (
    <div className='absolute z-10 w-full h-[150px] md:ps-30 '>
      <Image className=''
       src="/logoh.png"
          alt="Logo"
          width={380}
          height={80} 
      >
      </Image>
    </div>
  )
}

export default Header
