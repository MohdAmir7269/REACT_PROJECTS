
import React from 'react'
import cus1 from '../assets/images/cus1.jpg'
import cus2 from '../assets/images/cus2.jpg'
import cus3 from '../assets/images/cus3.jpg'
import cus4 from '../assets/images/cus4.jpg'

import cus5 from '../assets/images/cus5.jpg'
import cus6 from '../assets/images/cus6.jpg'
import cus7 from '../assets/images/cus7.jpg'
import cus8 from '../assets/images/cus8.jpg'
import cus9 from '../assets/images/cus9.jpg'
import cus10 from '../assets/images/cus10.jpg'
import cus11 from '../assets/images/cus11.jpg'
import cus12 from '../assets/images/cus12.jpg'




const Custmers = () => {
  return (
    <>
      <div className="row ms-2" id=''>
        <div class="row row-cols-1 row-cols-md-3 g-3">
          <div class="col  " id='col-1'>
            <div class="card h-100 pb-4">
              <div class="card-body">
                <h5 class="card-title fw-bold">Customers’ Most-Loved Fashion for you</h5>
              </div>
              <div className=''>
                <div class="row">
                  <div class="col-sm-6 mb-3 mb-sm-0">
                   <img src={cus1} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Up ro 45%of | Laptops</p>
                  </div>
                 <div class="col-sm-6 mb-3 mb-sm-0">
                   <img src={cus2} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}>Up ro 60% of | Kitchen appliances</p>
                  </div>
                </div>
                 <div class="row">
                  <div class="col-sm-6 mb-3 mb-sm-0">
                   <img src={cus3} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Min. 50% of | Offline furniture</p>
                  </div>
                 <div class="col-sm-6 mb-3 mb-sm-0">
                   <img src={cus4} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}>Up ro 60% of | Business purchases</p>
                  </div>
                </div>
              </div>
              <div>
              </div>
              
            <span className='ms-3' style={{color:'blue'}}>Explore all</span>
            </div>
          </div>
          <div class="col " id='col-2'>
            <div class="card h-100 pb-5">
              <div class="card-body">
                <h5 class="card-title fw-bold">Up to 40% off | Smart storage, clutter-free living</h5>
              </div>
               <div className=''>
                <div class="row">
                  <div class="col-sm-6  mb-sm-0">
                   <img src={cus5} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Cushion covers, bedsheet & more</p>
                  </div>
                 <div class="col-sm-6  mb-sm-0">
                   <img src={cus6} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}>Figurines, vases & more</p>
                  </div>
                </div>
                 <div class="row">
                  <div class="col-sm-6  mb-sm-0">
                   <img src={cus7} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Home Storage</p>
                  </div>
                 <div class="col-sm-6  mb-sm-0">
                   <img src={cus8} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}>Lighting Solution</p>
                  </div>
                </div>
              </div>

            </div>
            
          </div>
          <div class="col "id='col-3'>
            <div class="card h-100 pb-5">
              <div class="card-body">
                <h5 class="card-title fw-bold">Up to 60% off | Bestsellers from women-led brands</h5>
              </div>
                <div className=''>
                <div class="row">
                  <div class="col-sm-6  mb-sm-0">
                   <img src={cus9} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Air  conditioners</p>
                  </div>
                 <div class="col-sm-6  mb-sm-0">
                   <img src={cus10} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}>Refrigerators</p>
                  </div>
                </div>
                 <div class="row">
                  <div class="col-sm-6  mb-sm-0">
                   <img src={cus11} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Microwaves</p>
                  </div>
                 <div class="col-sm-6  mb-sm-0">
                   <img src={cus12} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}> Washing machines</p>
                  </div>
                </div>
              </div>
            </div>  
          </div>
        </div>
      </div>
    </>
  )
}

export default Custmers