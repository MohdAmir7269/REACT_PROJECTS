
import React from 'react'
import img1 from '../assets/images/img1.jpg'
import img2 from '../assets/images/img2.jpg'
import img3 from '../assets/images/img3.jpg'
import img4 from '../assets/images/img4.jpg'

import img5 from '../assets/images/img5.jpg'
import img6 from '../assets/images/img6.jpg'
import img7 from '../assets/images/img7.jpg'
import img8 from '../assets/images/img8.jpg'
import img9 from '../assets/images/img9.jpg'
import img10 from '../assets/images/img10.jpg'
import img11 from '../assets/images/img11.jpg'
import img12 from '../assets/images/img12.jpg'




const Card = () => {
  return (
    <>
      <div className="row ms-2" id=''>
        <div class="row row-cols-1 row-cols-md-3 g-3">
          <div class="col  " id='col-1'>
            <div class="card h-100 pb-4">
              <div class="card-body">
                <h5 class="card-title fw-bold">Bulk order discounts + Up to 18% GST savings</h5>
              </div>
              <div className=''>
                <div class="row">
                  <div class="col-sm-6 mb-3 mb-sm-0">
                   <img src={img1} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Up ro 45%of | Laptops</p>
                  </div>
                 <div class="col-sm-6 mb-3 mb-sm-0">
                   <img src={img2} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}>Up ro 60% of | Kitchen appliances</p>
                  </div>
                </div>
                 <div class="row">
                  <div class="col-sm-6 mb-3 mb-sm-0">
                   <img src={img3} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Min. 50% of | Offline furniture</p>
                  </div>
                 <div class="col-sm-6 mb-3 mb-sm-0">
                   <img src={img4} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}>Up ro 60% of | Business purchases</p>
                  </div>
                </div>
              </div>
              <div>
              </div>
              
            <span style={{color:'blue'}}>Create a free account</span>
            </div>
          </div>
          <div class="col " id='col-2'>
            <div class="card h-100 pb-5">
              <div class="card-body">
                <h5 class="card-title fw-bold">Revamp your home in style</h5>
              </div>
               <div className=''>
                <div class="row">
                  <div class="col-sm-6  mb-sm-0">
                   <img src={img5} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Cushion covers, bedsheet & more</p>
                  </div>
                 <div class="col-sm-6  mb-sm-0">
                   <img src={img6} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}>Figurines, vases & more</p>
                  </div>
                </div>
                 <div class="row">
                  <div class="col-sm-6  mb-sm-0">
                   <img src={img7} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Home Storage</p>
                  </div>
                 <div class="col-sm-6  mb-sm-0">
                   <img src={img8} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}>Lighting Solution</p>
                  </div>
                </div>
              </div>
            <span style={{color:'blue'}}>Explore all</span>

            </div>
            
          </div>
          <div class="col "id='col-3'>
            <div class="card h-100 pb-5">
              <div class="card-body">
                <h5 class="card-title fw-bold">Appliances for your home | Up to 55% off</h5>
              </div>
                <div className=''>
                <div class="row">
                  <div class="col-sm-6  mb-sm-0">
                   <img src={img9} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Air  conditioners</p>
                  </div>
                 <div class="col-sm-6  mb-sm-0">
                   <img src={img10} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}>Refrigerators</p>
                  </div>
                </div>
                 <div class="row">
                  <div class="col-sm-6  mb-sm-0">
                   <img src={img11} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Microwaves</p>
                  </div>
                 <div class="col-sm-6  mb-sm-0">
                   <img src={img12} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}> Washing machines</p>
                  </div>
                </div>
              </div>
            <span style={{color:'blue'}}>See more</span>
            </div>  
          </div>
        </div>
      </div>
    </>
  )
}

export default Card