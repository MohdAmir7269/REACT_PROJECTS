import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import img1 from '../assets/images/slideimg1.jpg'
import img2 from '../assets/images/slideimg2.jpg'
import img3 from '../assets/images/slideimg3.jpg'
import img4 from '../assets/images/slideimg4.jpg'
import img5 from '../assets/images/slideimg5.jpg'


import { Pagination } from "swiper/modules";

const Slider = () => {
  return (
    <Swiper
      modules={[Pagination]}
      pagination={{ clickable: true }}
      spaceBetween={20}
      slidesPerView={1}
    >
      <SwiperSlide id="swip">
        <img src={img1}  alt="" />
      </SwiperSlide>
      <SwiperSlide>
        <img src={img2}  alt="" /></SwiperSlide>
      <SwiperSlide>
        <img src={img3} alt="" /></SwiperSlide>
      <SwiperSlide>
        <img src={img4} alt="" /></SwiperSlide>
      <SwiperSlide>
        <img src={img5} alt="" /></SwiperSlide>
    </Swiper>
  );
};

export default Slider;
