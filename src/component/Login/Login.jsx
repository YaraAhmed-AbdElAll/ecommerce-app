import React from 'react'
import img from '../../assets/images/images.png'
import {useFormik} from 'formik'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import * as Yup from 'yup'
import { useContext } from 'react';
import { userContext } from '../../context/userContext';


export default function Login() {
  let{setlogin}=useContext(userContext)
  let navigate = useNavigate()
  async function handlelogin(formsData){
    console.log('login',formsData)
    
    let response=await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin',formsData)
    .then((response)=>{console.log('success',response)
      if(response.data.message == 'success')
      { localStorage.setItem('usertoken',response.data.token)
        setlogin(response.data.token)
        navigate('/')
      }
    })
    .catch((error)=>{console.log('error',error)})

  }

  let validationSchema=Yup.object({
    
    email:Yup.string().required('email is required').email('enter valid email'),
    password:Yup.string().required('password is required').matches(/^[A-Z][a-z0-9]{6,8}$/,'password is not valid'),
  })

let formik=useFormik({
initialValues:{
 
  email:'',
  password:'',
 

},validationSchema:validationSchema
,onSubmit:handlelogin

})




  return (
    <>
    <section className="bg-light py-3 py-md-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
            <div className="card border border-light-subtle rounded-3 shadow-sm">
              <div className="card-body p-3 p-md-4 p-xl-5">
               
                <h2 className="fs-6 fw-normal text-center text-secondary mb-4">Login now</h2>
                <form onSubmit={formik.handleSubmit}  action="#!">
                  <div className="row gy-2 overflow-hidden">
                    
                    
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="email" className="form-control" name="email" value={formik.values.email} id="email" placeholder="name@example.com" required/>
                        <label htmlFor="email" className="form-label">Email</label>
                        {
                        formik.touched.email && formik.errors.email?
                        <div className="text-danger">{formik.errors.email}</div>
                        :null
                      }
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="password" className="form-control" name="password" value={formik.values.password} id="password"  placeholder="Password" required/>
                        <label htmlFor="password" className="form-label">Password</label>
                        {
                        formik.touched.password && formik.errors.password?
                        <div className="text-danger">{formik.errors.password}</div>
                        :null
                      }
                      </div>
                    </div>
                    
    
                    <div className="col-12">
                      <div className="d-grid my-3">
                        <button className="btn btn-primary btn-lg" type="submit">Login</button>
                      </div>
                    </div>
                
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

          

      </div>

    </section>
    
    
    </>
  )
}
