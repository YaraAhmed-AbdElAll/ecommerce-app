"use client"

import { useState } from "react"
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  ShoppingBag,
  ArrowRight,
} from "lucide-react"
import styles from "./footer.module.css"

export default function Footer() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Subscribed with:", email)
    setEmail("")
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Company Info */}
          <div>
            <div>
              <h2 className={styles.sectionTitle}>Our Store</h2>
              <div className={styles.titleUnderline}></div>
            </div>
            <p className={styles.sectionText}>
              We offer the best products at competitive prices with excellent customer service.
            </p>
            <div className={styles.contactContainer}>
              <div className={styles.contactItem}>
                <div className={styles.iconContainer}>
                  <Phone size={18} className={styles.icon} />
                </div>
                <span className={styles.contactText}>+123 456 7890</span>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.iconContainer}>
                  <Mail size={18} className={styles.icon} />
                </div>
                <span className={styles.contactText}>info@yourstore.com</span>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.iconContainer}>
                  <MapPin size={18} className={styles.icon} />
                </div>
                <span className={styles.contactText}>123 Shopping Street, City</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div>
              <h2 className={styles.sectionTitle}>Quick Links</h2>
              <div className={styles.titleUnderline}></div>
            </div>
            <ul className={styles.linksList}>
              {["Home", "Products", "Special Offers", "My Account", "Track Order", "About Us"].map((link) => (
                <li key={link} className={styles.linkItem}>
                  <a href="#" className={styles.link}>
                    <span className={styles.linkDot}></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <div>
              <h2 className={styles.sectionTitle}>Customer Service</h2>
              <div className={styles.titleUnderline}></div>
            </div>
            <ul className={styles.linksList}>
              {["Privacy Policy", "Terms of Use", "Return Policy", "FAQ", "Contact Us"].map((link) => (
                <li key={link} className={styles.linkItem}>
                  <a href="#" className={styles.link}>
                    <span className={styles.linkDot}></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <div>
              <h2 className={styles.sectionTitle}>Newsletter</h2>
              <div className={styles.titleUnderline}></div>
            </div>
            <p className={styles.sectionText}>Subscribe to our newsletter for the latest offers and updates.</p>
            <form onSubmit={handleSubmit} className={styles.newsletterForm}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className={styles.newsletterInput}
                required
              />
              <button type="submit" className={styles.submitButton}>
                <ArrowRight size={20} />
              </button>
            </form>

            {/* Social Media */}
            <div className={styles.socialContainer}>
              <h3 className={styles.socialTitle}>Follow Us</h3>
              <div className={styles.socialIcons}>
                <a href="#" className={`${styles.socialIcon} ${styles.facebookIcon}`} aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href="#" className={`${styles.socialIcon} ${styles.twitterIcon}`} aria-label="Twitter">
                  <Twitter size={20} />
                </a>
                <a href="#" className={`${styles.socialIcon} ${styles.instagramIcon}`} aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="#" className={`${styles.socialIcon} ${styles.youtubeIcon}`} aria-label="YouTube">
                  <Youtube size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className={styles.paymentSection}>
          <h3 className={styles.paymentTitle}>Payment Methods</h3>
          <div className={styles.paymentMethods}>
            <div className={styles.paymentMethod}>
              <CreditCard size={24} className={styles.paymentIcon} />
              <span>Credit Cards</span>
            </div>
            <div className={styles.paymentMethod}>
              <ShoppingBag size={24} className={styles.paymentIcon} />
              <span>PayPal</span>
            </div>
            <div className={styles.paymentMethod}>
              <span className={styles.codText}>COD</span>
              <span>Cash On Delivery</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.copyright}>
          <p>© {new Date().getFullYear()} Your Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
