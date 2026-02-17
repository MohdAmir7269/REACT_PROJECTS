import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import cook1 from '../assets/images/cook1.jpg' 
import cook2 from '../assets/images/cook2.jpg'
import cook3 from '../assets/images/cook3.jpg' 
import cook4 from '../assets/images/cook4.jpg' 
import cook5 from '../assets/images/cook5.jpg' 
import cook6 from '../assets/images/cook6.jpg' 
import cook7 from '../assets/images/cook7.jpg' 
import cook8 from '../assets/images/cook8.jpg' 
import cook9 from '../assets/images/cook9.jpg' 
import cook10 from '../assets/images/cook10.jpg' 
import cook11 from '../assets/images/cook11.jpg' 
import cook12 from '../assets/images/cook12.jpg'
 
import cook13 from '../assets/images/cook13.jpg'

import { Keyboard, Pagination, Navigation } from 'swiper/modules';
const Cookware = () => {
  return (
  <>
  <div className='mt-2'> 
     <span className='fs-4 fw-bold ms-5'>Up to 60% off | Cookware, kitchen tool & more | Amazon Launchpad</span>  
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
        <SwiperSlide><img src={cook1}  alt="" /></SwiperSlide>
        <SwiperSlide><img src={cook2} alt="" /></SwiperSlide>
        <SwiperSlide><img src={cook3} alt="" /></SwiperSlide>
        <SwiperSlide><img src={cook4} alt="" /></SwiperSlide>
        <SwiperSlide><img src={cook5} alt="" /></SwiperSlide>
        <SwiperSlide><img src={cook6} alt="" /></SwiperSlide>
        <SwiperSlide><img src={cook7} alt="" /></SwiperSlide>
        <SwiperSlide><img src={cook8} alt="" /></SwiperSlide>
        <SwiperSlide><img src={cook9} alt="" /></SwiperSlide>
        
        <SwiperSlide><img src={cook10} alt="" /></SwiperSlide>
        <SwiperSlide><img src={cook11} alt="" /></SwiperSlide>
        <SwiperSlide><img src={cook12} alt="" /></SwiperSlide>
        
        <SwiperSlide><img src={cook13} alt="" /></SwiperSlide>
      </Swiper>
      </div>

  </>
  )
}

export default Cookware