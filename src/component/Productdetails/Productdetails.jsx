import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import { useContext } from 'react'
import toast from 'react-hot-toast'
import { cartContext } from '../../context/cartContext'

export default function Productdetails() {
    let{id}=useParams();
    let[details,setdetails]=useState(null);
  function GetSpecificProduct(){
 axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
 .then(({data})=>{
    console.log(data.data)
    setdetails(data.data)
 })
 .catch((error)=>{error})
  }

  let{addProductToCart}=useContext(cartContext)
  async function addProductItem(id){
    let response=await addProductToCart(id)
    console.log('response',response)
    if(response.data.status=='success'){
      toast.success(response.data.message)
    }
    else{toast.error(response.data.message)}
  }


  useEffect(()=>{GetSpecificProduct()},[])
  return (
    <div className='container' >
    <div className=' d-flex'>
      <div className='w-25'>
        <img src={details?.imageCover} alt={details?.title} className='w-100'/>
      </div>
     <div className='w-50 justify-content-center align-content-center'>
       <h1>{details?.title}</h1> 
        <p>{details?.description}</p>
        <p>{details?.category.name}</p>

        <div className="d-flex justify-content-between my-2">
        <span>{details?.price} EGP</span>
        <span>{details?.ratingsQuantity}<i className="fas fa-star text-warning"></i></span>
        </div>
        <button onClick={()=>{addProductItem(details?.id)}}  className='btn bg-info text-white p-2 w-100'>Add To Cart</button>
      

        
</div>
    </div>
    </div>
  )
}
