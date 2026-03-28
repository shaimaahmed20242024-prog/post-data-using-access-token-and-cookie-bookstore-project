import React from 'react'
import ProfileComponent from '../../components/ProfileComponent/ProfileComponent'
import styles from './Profile.module.css'
import Cookies from "js-cookie";

 function Profile() {
    const token = Cookies.get('accessToken') 
    return (
        <>
            <div className={styles.HeroSection}>
            </div>      
            <ProfileComponent/>
        </>
    )
}
export default Profile