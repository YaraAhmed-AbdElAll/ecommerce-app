import React, { useEffect, useState } from 'react'
import Slider from "react-slick";
import axios from 'axios';
export default function Categoryslider() {
 let[category,setcategory]=useState([])
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 1,
      };
      function getCategories(){
        axios.get('https://ecommerce.routemisr.com/api/v1/categories')
        .then(({data}) => {
            setcategory(data.data);
            console.log('category', category);
        })
        .catch(error => {
            console.error('Error fetching categories:', error);
        });
    }
  useEffect(()=>{
    getCategories();
  },[]) 

  return (
    <>
    <Slider {...settings}>
      {
        category.map((img)=>{
            return(
              <>
              <img src={img.image} alt={img.name} className='category-img' />
              </>

            )
        })
      }
    </Slider>

    
    </>
  )
}
