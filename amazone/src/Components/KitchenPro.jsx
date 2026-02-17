
import React from 'react'
import kitchenimg1 from '../assets/images/kitchenimg1.jpg'
import kitchenimg2 from '../assets/images/kitchenimg2.jpg'
import kitchenimg3 from '../assets/images/kitchenimg3.jpg'
import kitchenimg4 from '../assets/images/kitchenimg4.jpg'
import kitchenimg5 from '../assets/images/kitchenimg5.jpg'
import kitchenimg6 from '../assets/images/kitchenimg6.jpg'
import kitchenimg7 from '../assets/images/kitchenimg7.jpg'
import kitchenimg8 from '../assets/images/kitchenimg8.jpg'
import kitchenimg9 from '../assets/images/kitchenimg9.jpg'
import kitchenimg10 from '../assets/images/kitchenimg10.jpg'
import kitchenimg11 from '../assets/images/kitchenimg11.jpg'
import kitchenimg12 from '../assets/images/kitchenimg12.jpg'




const KitchenPro = () => {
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
                   <img src={kitchenimg1} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Up ro 45%of | Laptops</p>
                  </div>
                 <div class="col-sm-6 mb-3 mb-sm-0">
                   <img src={kitchenimg2} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}>Up ro 60% of | Kitchen appliances</p>
                  </div>
                </div>
                 <div class="row">
                  <div class="col-sm-6 mb-3 mb-sm-0">
                   <img src={kitchenimg3} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Min. 50% of | Offline furniture</p>
                  </div>
                 <div class="col-sm-6 mb-3 mb-sm-0">
                   <img src={kitchenimg4} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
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
                   <img src={kitchenimg5} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Cushion covers, bedsheet & more</p>
                  </div>
                 <div class="col-sm-6  mb-sm-0">
                   <img src={kitchenimg6} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}>Figurines, vases & more</p>
                  </div>
                </div>
                 <div class="row">
                  <div class="col-sm-6  mb-sm-0">
                   <img src={kitchenimg7} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Home Storage</p>
                  </div>
                 <div class="col-sm-6  mb-sm-0">
                   <img src={kitchenimg8} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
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
                   <img src={kitchenimg9} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Air  conditioners</p>
                  </div>
                 <div class="col-sm-6  mb-sm-0">
                   <img src={kitchenimg10} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className=' fw-bold' style={{ fontSize: "12px" }}>Refrigerators</p>
                  </div>
                </div>
                 <div class="row">
                  <div class="col-sm-6  mb-sm-0">
                   <img src={kitchenimg11} className=' ms-2' alt="" style={{ width: "145px", height: "105px" }} />
                  <p className='ms-3 fw-bold' style={{ fontSize: "12px" }}>Microwaves</p>
                  </div>
                 <div class="col-sm-6  mb-sm-0">
                   <img src={kitchenimg12} className='img-fluid ' alt="" style={{ width: "145px", height: "105px" }} />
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

export default KitchenPro