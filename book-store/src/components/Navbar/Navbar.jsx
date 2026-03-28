import styles from './Navbar.module.css'
import '../../globals.css'
import { NavLink } from "react-router";
function Navbar() {
    return (
        <>
            <nav>
                <div className={styles.logoLinks}>
                    <div className={styles.logo}>
                        <svg width="27" height="32" viewBox="0 0 27 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2.66675 0H22.6667C24.8721 0 26.6667 1.79467 26.6667 4V28C26.6667 30.2053 24.8721 32 22.6667 32H8.01086e-05V2.66667C8.01086e-05 1.196 1.19608 0 2.66675 0ZM2.66675 24H18.6667V2.66667H13.3334V14.6667L10.0001 11.3333L6.66675 14.6667V2.66667H2.66675V24ZM22.6667 2.66667H21.3334V24H22.6667C23.1347 24 23.5827 24.0813 24.0001 24.2293V4C24.0001 3.26533 23.4014 2.66667 22.6667 2.66667ZM22.6667 29.3333C23.4014 29.3333 24.0001 28.7347 24.0001 28C24.0001 27.2653 23.4014 26.6667 22.6667 26.6667H2.66675V29.3333H22.6667Z" fill="white" />
                        </svg>
                        <span>BookShop</span>
                    </div>
                    <div className={styles.line}>
                        <svg width="1" height="30" viewBox="0 0 1 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <line x1="0.5" y1="2.18557e-08" x2="0.499999" y2="30" stroke="white" strokeOpacity="0.3" />
                        </svg>
                    </div>
                    <div className={styles.navlinks} >
                        <NavLink to="/" className={styles.home}>Home </NavLink>
                        <NavLink to="/book">Book</NavLink>
                        <NavLink to="/about">About us</NavLink>
                    </div>
                </div>
                <div className={styles.navbuttons}>
                    <button className={styles.logIn}><NavLink to="/login">Login</NavLink></button>
                    <button className={styles.signUp}><NavLink to="/signup">SignUP</NavLink></button>
                </div>
            </nav>
        </>

    )
}
export default Navbar