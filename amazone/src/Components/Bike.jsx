import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import bimg1 from '../assets/images/bike1.jpg'
import bimg2 from '../assets/images/bike2.jpg' 
import bimg3 from '../assets/images/bike3.jpg' 
import bimg4 from '../assets/images/bike4.jpg' 
import bimg5 from '../assets/images/bike5.jpg' 
import bimg6 from '../assets/images/bike6.jpg' 
import bimg7 from '../assets/images/bike7.jpg' 
import bimg8 from '../assets/images/bike8.jpg' 
import bimg9 from '../assets/images/bike9.jpg' 
import bimg10 from '../assets/images/bike10.jpg' 
import bimg11 from '../assets/images/bike11.jpg' 
import bimg12 from '../assets/images/bike12.jpg'

import { Keyboard, Pagination, Navigation } from 'swiper/modules';
const Bike = () => {
  return (
  <>
  <div className='mt-4'>
      <span className='fs-4 fw-bold ms-5'>Starting ₹70,348 | From daily commutes to weekend thrills</span><span className='ms-4 text-primary'>See All offers</span>
  <Swiper top={20}
        slidesPerView={3.6}
        spaceBetween={30}
        keyboard={{
          enabled: true,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Keyboard, Pagination, Navigation]}
        className="mySwiper mt-4  "
      >
        <SwiperSlide><div className='slide-img'><img src={bimg1} alt="bimg1" /></div></SwiperSlide>
        <SwiperSlide><img src={bimg2} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bimg3} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bimg4} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bimg5} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bimg6} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bimg7} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bimg8} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bimg9} alt="" /></SwiperSlide>
        
        <SwiperSlide><img src={bimg10} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bimg11} alt="" /></SwiperSlide>
        <SwiperSlide><img src={bimg12} alt="" /></SwiperSlide>
      </Swiper>
      </div>

  </>
  )
}

export default Bike