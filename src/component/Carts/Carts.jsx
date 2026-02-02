import React, { useEffect, useState } from 'react'

import { useContext } from 'react'
import { cartContext } from '../../context/cartContext'
import { Link } from 'react-router-dom'

export default function Carts() {
  let [product,setProduct] = useState([])
  let {getProductToCart,deleteproductfromcart,updateproductfromcart} = useContext(cartContext)
  let[cartId,setcartId]=useState(0)
  let [loadingProductId, setLoadingProductId] = useState(null);


  async function getProduct() {
    let { data } = await getProductToCart();   
  console.log("data.data:", data.data);
  setcartId(data?.data._id)
  setProduct(data?.data?.products);
  }

  useEffect( ()=>{
    getProduct()
  } , [] )

async function deleteproduct(id){
  console.log(id)
 let{data}=await deleteproductfromcart(id)
 setProduct(data?.data.products);
}

async function handleCountChange(productId, newCount) {
  if (newCount < 1) return;
  setLoadingProductId(productId);
  const response = await updateproductfromcart(productId, newCount);
  if(response?.data?.status=='success'){
    setProduct(response.data?.data?.products); 
  }else{
    console.error('Failed to update product count:', response);
  }
  setLoadingProductId(null);
 
}

// بنحسب إجمالي السعر لكل المنتجات في السلة، عن طريق جمع حاصل ضرب سعر كل منتج × كميته
//  بيعدي على كل عنصر فيه ويجمع النواتج دي ويخزنها في totalPrice

let totalPrice = product?.reduce((acc, item) => acc + (item.price * item.count), 0);



  return (
    <>
    <div className='d-flex justify-content-center '>
   <section className="h-100 ">
  <div className="container h-100 py-5">
    <div className="  d-flex justify-content-center align-items-center h-100">
      <div className="col-8">

      <div className="d-flex justify-content-between align-items-center mb-4">
      <h3 className="fw-semibold text-center mb-3 text-primary">Shopping Cart</h3>
              <div>
                <p className="mb-0">
                  <span className="text-muted">Sort by:</span>{" "}
                  <a href="#!" className="text-body">
                    price <i className="fas fa-angle-down mt-1"></i>
                  </a>
                </p>
              </div>
            </div>

       
     { 
     product?.map((item,index)=>{

    
    

return(
  
  <div className="card  rounded-3 mb-4" key={index}>
<div className="card-body p-4">
  <div className="row d-flex justify-content-between align-items-center">
    <div className="col-md-2 col-lg-2 col-xl-2">
      <img
        src={item.product?.imageCover}
        className="img-fluid rounded-3" alt={item.product?.title}/>
    </div>
    <div className="col-md-3 col-lg-3 col-xl-3">
      <p className="lead fw-normal mb-2">{item.product?.title}</p>
      <p><span className="text-muted">Category: </span>
      {item.product.category?.name}</p>
    </div>
    <div className="col-md-3 col-lg-3 col-xl-2 d-flex align-items-center">
  <button className="btn btn-link px-2"
    disabled={loadingProductId === item.product.id}
    onClick={() => handleCountChange(item.product.id, item.count - 1)}>
    <i className="fas fa-minus"></i>
  </button>

  <input
    type="number"
    min="1"
    value={item.count}
    readOnly
    className="form-control form-control-sm"
  />

  <button className="btn btn-link px-2"
    disabled={loadingProductId === item.product.id}
    onClick={() => handleCountChange(item.product.id, item.count + 1)}>
    <i className="fas fa-plus"></i>
  </button>

  {loadingProductId === item.product.id && (
    <div className="spinner-border text-primary spinner-border-sm ms-2" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
  )}
</div>
    <div className="col-md-3 col-lg-2 col-xl-2 offset-lg-1">
      <h5 className="mb-0">{item.price} EGP</h5>
    </div>
    <div className="col-md-1 col-lg-1 col-xl-1 text-end">
      <a onClick={()=>{deleteproduct(item?.product.id)}} href="#!" className="text-danger"><i className="fas fa-trash fa-lg"></i></a>
    </div>
  </div>
</div>
</div>

)

     })
        
      }
        {/* You can repeat the item block as needed... */}

        <div className="card mb-4">
          <div className="card-body p-4  d-flex flex-row">
            <div data-mdb-input-init className="form-outline flex-fill">
              <input type="text" id="form1" className="form-control form-control-lg" />
              <label className="form-label" htmlFor="form1">Discound code</label>
            </div>
            <button type="button" data-mdb-button-init data-mdb-ripple-init className="btn btn-outline-warning btn-lg ms-3">Apply</button>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <button type="button" data-mdb-button-init data-mdb-ripple-init className="btn btn-warning btn-block btn-lg">Proceed to Pay</button>
          </div>
        
        </div>
        
      </div>
    </div>
  </div>
</section>

<div style={{ marginTop: "120px" }} className="col-12  col-md-6 col-lg-3  mx-5 mb-4">
  <div className="card shadow-lg border-0 rounded-4">
    <div className="card-body p-4">
      <h3 className="fw-semibold text-center mb-3 text-primary">Shopping Cart</h3>
      <h5 className="text-muted text-center mb-4">
        Total Price: <span className="fw-semibold text-dark">{totalPrice} EGP</span>
      </h5>

      <div className="d-flex justify-content-center align-items-center px-2">
        
      <Link to = {`/checkout/${cartId}`} className="btn btn-primary btn-sm">
       Checkout
       </Link>

      </div>
    </div>
  </div>
</div>
      
</div>

    </>
  )
}
