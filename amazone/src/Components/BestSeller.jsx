import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import bs1 from '../assets/images/bs1.jpg' 
import bs2 from '../assets/images/bs2.jpg'
import bs3 from '../assets/images/bs3.jpg' 
import bs4 from '../assets/images/bs4.jpg' 
import bs5 from '../assets/images/bs5.jpg' 
import bs6 from '../assets/images/bs6.jpg' 
import bs7 from '../assets/images/bs7.jpg' 
import bs8 from '../assets/images/bs8.jpg' 
import bs9 from '../assets/images/bs9.jpg' 
import bs10 from '../assets/images/bs10.jpg' 
import bs11 from '../assets/images/bs11.jpg' 
import bs12 from '../assets/images/bs12.jpg'
 
import bs13 from '../assets/images/bs13.jpg' 
import bs14 from '../assets/images/bs14.jpg' 
import bs15 from '../assets/images/bs15.jpg' 
import bs16 from '../assets/images/bs16.jpg' 
import bs17 from '../assets/images/bs17.jpg' 
import bs18 from '../assets/images/bs18.jpg'

import { Keyboard, Pagination, Navigation } from 'swiper/modules';
const BestSeller = () => {
  return (
  <>
  <div className='mt-4'> 
     <span className='fs-4 fw-bold ms-5'>Best Sellers in Clothing & Accessories</span>
  <Swiper
        slidesPerView={6.3}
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
        <SwiperSlide><img src={bs1}  alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs2} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs3} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs4} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs5} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs6} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs7} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs8} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs9} alt="" /></SwiperSlide>
        
        <SwiperSlide><img src={bs10} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs11} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs12} alt="" /></SwiperSlide>
        
        <SwiperSlide><img src={bs13} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs14} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs15} alt="" /></SwiperSlide>
    
        <SwiperSlide><img src={bs16} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs17} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bs18} alt="" /></SwiperSlide>
      </Swiper>
      </div>

  </>
  )
}

export default BestSeller