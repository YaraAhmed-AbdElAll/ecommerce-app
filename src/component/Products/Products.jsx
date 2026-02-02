import React, { useContext } from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios';
import Loader from  '../Loader/Loader'
import { Link } from 'react-router-dom';
import { cartContext } from '../../context/cartContext';
import toast from 'react-hot-toast';
import Categoryslider from '../Categoryslider/Categoryslider';
export default function Products() {
 
  const[products,setproducts]=useState([])
  const[isLoading,setLoading]=useState(true)
 
  async function getAllproducts() {
    try {
      let response = await axios.get('https://ecommerce.routemisr.com/api/v1/products');
      console.log('response',response.data.data);
      setLoading(false);
      setproducts(response.data.data);
    } catch (error) {
      console.log("error", error);
      setLoading(false);
    }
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



  useEffect(()=>{getAllproducts()},[])

  
  return (
    <div className='px-4'>
      <h2 className='text-secondary'>ALL popular categories </h2>
    {
      <Categoryslider/>
     }
  <h2 className='text-secondary'>All Products</h2>
    <div className="container">
 
  {
  
        !isLoading?  
        <div className="d-flex flex-wrap">
        {products.map( (product)=>{
          return(
           
            <>
            <div className="w-25 px-4 styleproduct">
            <Link to={`/productdetails/${product.id}`}>
            <img src={product.imageCover} className="w-100" alt={product.title} />
            <span className="text-info d-block"> {product.category.name} </span>
            <span className=" d-block"> {product.title.split(' ').slice(0,3).join(' ')} </span>
  
            <div className="d-flex justify-content-between my-2">
  
              <span>{product.price} EGP</span>
              <span>{product.ratingsQuantity}<i className="fas fa-star text-warning"></i></span>
              
            </div>
            </Link>
            <button onClick={()=>{addProductItem(product.id)}} className='btn bg-info w-100 text-white p-2 m-2'>Add To Cart</button>
            </div>
            </>
            
          ) 
         
        } )}
  
      </div>:
      <Loader/>  
      }
  
  
  
      
      
    </div>
    </div>
  )
  }
  