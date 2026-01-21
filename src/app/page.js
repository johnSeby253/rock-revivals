import Cardsection from '@/component/Cardsection'
import Carsection from '@/component/Carsection'
import Footer from '@/component/Footer'
import Header from '@/component/Header'
import Herosection from '@/component/Herosection'
import ImageGallery from '@/component/ImageGallery '
import ThreeDsection from '@/component/ThreeDsection'
import React from 'react'

const page = () => {
  return (
    <div className='w-screen h-full '>
      <Header />
      <Herosection />
      <Cardsection />
      <ThreeDsection />
      <ImageGallery />
      <Carsection />
      <Footer />
    </div>
  )
}

export default page
