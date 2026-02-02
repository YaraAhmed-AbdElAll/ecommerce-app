import React from 'react'
import img from '../../assets/images/shpping-bag2.jpg'
import { NavLink, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { userContext } from '../../context/userContext';
import { cartContext } from '../../context/cartContext'
export default function Navbar() {
 let {cartNumber}=useContext(cartContext)
  let{islogin,setlogin}=useContext(userContext)
  let navigate=useNavigate()
  function logout(){
    localStorage.removeItem('usertoken')
    setlogin(null)
    navigate('/login')
    
  }
  return (
    <nav className="bg-light shadow-sm">
    <div className="container py-2">
      <div className="d-flex flex-column flex-lg-row justify-content-between align-items-center">
        {/* Logo and Navigation Links */}
        <div className="logo d-flex align-items-center">
          <img src={img} alt="logo-image" width="50" className="me-3" />

          {islogin && (
            <ul className="list-unstyled d-flex mb-0 flex-wrap">
              <li className="me-3">
                <NavLink
                  className={({ isActive }) =>
                    `text-decoration-none p-2 ${isActive ? "fw-bold text-primary border-bottom border-primary" : "text-dark"}`
                  }
                  to=""
                >
                  
                  Products
                </NavLink>
              </li>
              <li className="me-3 position-relative ">
                <NavLink
                  className={({ isActive }) =>
                    `text-decoration-none p-2 ${isActive ? "fw-bold text-primary   border-bottom border-primary" : "text-dark"}`
                  }
                  to="carts"
                >
                  Cart
                </NavLink>
                <span className="badge position-absolute top-0 start-100 translate-middle  bg-warning text-dark">{cartNumber}</span>
              </li>

              
              
            
              <li className="me-3">
                <NavLink
                  className={({ isActive }) =>
                    `text-decoration-none p-2 ${isActive ? "fw-bold text-primary border-bottom border-primary" : "text-dark"}`
                  }
                  to="brands"
                >
                  Brands
                </NavLink>
              </li>
            </ul>
          )}
        </div>

        {/* Authentication and Social Links */}
        <div className="social mt-3 mt-lg-0">
          <ul className="list-unstyled d-flex mb-0 align-items-center">
            {!islogin ? (
              <>
                <li className="me-3">
                  <NavLink
                    className={({ isActive }) =>
                      `text-decoration-none p-2 ${isActive ? "fw-bold text-primary" : "text-dark"}`
                    }
                    to="register"
                  >
                    Register
                  </NavLink>
                </li>
                <li className="me-3">
                  <NavLink
                    className={({ isActive }) =>
                      `text-decoration-none p-2 ${isActive ? "fw-bold text-primary" : "text-dark"}`
                    }
                    to="login"
                  >
                    Login
                  </NavLink>
                </li>
              </>
            ) : (
              <li className="me-3">
                <a
                  style={{ cursor: "pointer" }}
                  onClick={logout}
                  className="text-decoration-none p-2 text-dark hover-effect"
                >
                  Logout
                </a>
              </li>
            )}

            <li className="ms-2">
              <div className="social-icons">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-dark mx-1">
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-dark mx-1">
                  <i className="fab fa-youtube"></i>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-dark mx-1">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </nav>
  )
}
