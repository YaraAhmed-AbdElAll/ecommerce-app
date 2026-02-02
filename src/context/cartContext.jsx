import React, { createContext, useState } from 'react'
import axios from 'axios';

export let cartContext=createContext();
let headers={
    token:localStorage.getItem('usertoken')
}

export default function CartContextProvider(props) {
    let [cartNumber,setcartNumber]=useState(0)
    function addProductToCart(productId){
        return axios.post('https://ecommerce.routemisr.com/api/v1/cart',{productId:productId},{headers:headers})
        .then((response)=>{console.log('response',response)
            setcartNumber(response?.data?.numOfCartItems)
            return response
        })
        .catch((error)=>error)
    }

  function getProductToCart(){
   return axios.get('https://ecommerce.routemisr.com/api/v1/cart',{headers:headers})
   .then((response)=>{
    console.log('response',response)
    setcartNumber(response?.data?.numOfCartItems)
     return response
   })
   .catch((error)=>error)

  }
  function deleteproductfromcart(productId){
   return axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {
        headers:headers
    }
   )
   .then((response)=>{
    console.log('response',response)
    setcartNumber(response?.data?.numOfCartItems)
    return response
   })
   .catch((error)=>error)

  }



async function updateproductfromcart(productId, count) {
 return axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {count:count},
    {headers:headers}
 ).then((response)=>{console.log('response',response)
 return response}
).catch((error)=>error)
}


  return (
   <cartContext.Provider value={{addProductToCart,getProductToCart,deleteproductfromcart,updateproductfromcart,cartNumber}} >{props.children}
   </cartContext.Provider>
  )
}
