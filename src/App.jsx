import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './component/Layout/Layout'
import Products from './component/Products/Products'
import Login from './component/Login/Login'
import Register from './component/Register/Register'
import Brands from './component/Brands/Brands'
import Carts from './component/Carts/Carts'
import Notfound from './component/Notfound/Notfound'
import CounterContextProvider from './context/counterContext'
import UserContextProvider from './context/userContext'
import Protectedroutes from './component/Protectedroutes/Protectedroutes'
import Productdetails from './component/Productdetails/Productdetails'
import Checkout from './component/Checkout/Checkout'
import { Toaster } from 'react-hot-toast'
import CartContextProvider from './context/cartContext'

let routers = createBrowserRouter([
  {path:'' , element:<Layout/> , children:[
    {index:true , element:<Protectedroutes><Products/></Protectedroutes>},
    {path:'login' , element:<Login/>},
    {path:'register' , element:<Register/>},
    {path:'brands' , element:<Protectedroutes><Brands/></Protectedroutes>},
    {path:'productdetails/:id', element:<Protectedroutes><Productdetails/></Protectedroutes>},
    {path:'carts' , element:<Protectedroutes><Carts/></Protectedroutes>},
    {path:'checkout/:cartId',element:<Protectedroutes><Checkout/></Protectedroutes>},
    {path:'*' , element:<Notfound/>}
  ]}
])

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <CartContextProvider>
      <UserContextProvider>
        <CounterContextProvider>  
          <RouterProvider router = {routers}></RouterProvider>
          <Toaster/>
          </CounterContextProvider>
          </UserContextProvider>
          </CartContextProvider>
    </>
  )
}

export default App
