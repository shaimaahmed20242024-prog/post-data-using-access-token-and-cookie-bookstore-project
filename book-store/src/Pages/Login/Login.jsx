import React from 'react'
import LoginComponent from '../../components/LoginComponent/LoginComponent'
// import HeroSection from '../../components/HeroSection/HeroSection'
import styles from './Login.module.css'
import { ErrorMessage } from 'formik'

function Login() {
  return (
    <>
      <div className={styles.HeroSection}>
      </div>
      <LoginComponent />
    </>
  )
}
export default Login