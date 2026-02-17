import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import smartfur1 from '../assets/images/smartfur1.jpg' 
import smartfur2 from '../assets/images/smartfur2.jpg'
import smartfur3 from '../assets/images/smartfur3.jpg' 
import smartfur4 from '../assets/images/smartfur4.jpg' 
import smartfur5 from '../assets/images/smartfur5.jpg' 
import smartfur6 from '../assets/images/smartfur6.jpg' 
import smartfur7 from '../assets/images/smartfur7.jpg' 
import smartfur8 from '../assets/images/smartfur8.jpg' 
import smartfur9 from '../assets/images/smartfur9.jpg' 
import smartfur10 from '../assets/images/smartfur10.jpg' 
import smartfur11 from '../assets/images/smartfur11.jpg' 
import smartfur12 from '../assets/images/smartfur12.jpg'
import smartfur13 from '../assets/images/smartfur13.jpg'
import smartfur14 from '../assets/images/smartfur14.jpg'

import { Keyboard, Pagination, Navigation } from 'swiper/modules';
const SmartFur = () => {
  return (
  <>
  <div className='mt-2'> 
     <span className='fs-4 fw-bold ms-5'>Up to 60% Off | Smart furniture for every room</span>  
  <Swiper
        slidesPerView={4.3}
        spaceBetween={25}
        keyboard={{
          enabled: true,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Keyboard, Pagination, Navigation]}
        className="mySwiper mt-5  "
      >
        <SwiperSlide><img src={smartfur1}  alt="" /></SwiperSlide>
        <SwiperSlide><img src={smartfur2} alt="" /></SwiperSlide>
        <SwiperSlide><img src={smartfur3} alt="" /></SwiperSlide>
        <SwiperSlide><img src={smartfur4} alt="" /></SwiperSlide>
        <SwiperSlide><img src={smartfur5} alt="" /></SwiperSlide>
        <SwiperSlide><img src={smartfur6} alt="" /></SwiperSlide>
        <SwiperSlide><img src={smartfur7} alt="" /></SwiperSlide>
        <SwiperSlide><img src={smartfur8} alt="" /></SwiperSlide>
        <SwiperSlide><img src={smartfur9} alt="" /></SwiperSlide>
        <SwiperSlide><img src={smartfur10} alt="" /></SwiperSlide>
        <SwiperSlide><img src={smartfur11} alt="" /></SwiperSlide>
        <SwiperSlide><img src={smartfur12} alt="" /></SwiperSlide>
        <SwiperSlide><img src={smartfur13} alt="" /></SwiperSlide>
        <SwiperSlide><img src={smartfur14} alt="" /></SwiperSlide>
      </Swiper>
      </div>

  </>
  )
}

export default SmartFur