import React, { useEffect ,useState } from 'react'
import Slider from "react-slick";
import axios from 'axios';

export default function Brandslider() {
    let[Brands,setBrands]=useState([])
    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
      };
     async function getBrands(){
       let response= await axios.get('https://ecommerce.routemisr.com/api/v1/brands')
       
       console.log(response);
      setBrands(response.data.data);
        
      }

      useEffect(() => {
        getBrands();
      }, []);
  return (
    <>
    <div className="container py-5">
  <Slider {...settings}>
    {Brands.map((Brand) => (
      <div key={Brand._id} className="d-flex justify-content-center align-items-center px-2">
        <img
          src={Brand.image}
          alt={Brand.name}
          className="img-fluid rounded shadow-sm"
          style={{ height: '150px', objectFit: 'contain' }}
        />
      </div>
    ))}
  </Slider>
</div>
  
    </>
  )
}
