import styles from './SignUpComponent.module.css'
import * as Yup from 'yup';
import { ErrorMessage, useFormik } from 'formik';
import { NavLink } from 'react-router';
import { useState } from 'react';


const SignUpComonent = () => {

    const [showPassword, setShowPassword] = useState(false);
    // Pass the useFormik() hook initial form values and a submit function that will
    // be called when the form is submitted
    const formik = useFormik({
        initialValues: {
            firstname: '',
            lastName: '',
            email: '',
            password: '',
            confirmpassword: '',
            rememberMe: false,
        }, validationSchema: Yup.object({
            firstname: Yup.string().min(8, 'Must be 8 characters at least').required('Required'),
            lastName: Yup.string().min(8, 'Must be 8 characters at least').required('Required'),
            email: Yup.string().email('Invalid email address').required('Required'),
            password: Yup.string()
                .min(8, 'Must be 8 characters at least')
                .required('Required'),
            confirmpassword: Yup.string()
                .min(8, 'Must be 8 characters at least')
                .required('Required'),
        }),
        onSubmit: values => {
            alert(JSON.stringify(values, null, 2));
            console.log(values)
        },
    });
    return (
        <>
            <div className={styles.SignUpSection}>
                <form onSubmit={formik.handleSubmit}>
                    <div className={styles.firstLastName}>
                        <div className={styles.firstName}>
                            <label htmlFor="firstname">First Name</label>
                            <input
                                id="firstname"
                                name="firstname"
                                type="firstname"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.firstname}
                                placeholder='John'
                            />
                            {formik.touched.firstname && formik.errors.firstname ? (
                                <div>{formik.errors.firstname}</div>
                            ) : null}
                        </div>
                        <div className={styles.lastName}>
                            <label htmlFor="lastName">Last Name</label>
                            <input
                                id="lastName"
                                name="lastName"
                                type="text"
                                onChange={formik.handleChange}
                                value={formik.values.lastName}
                                placeholder='Smith'
                            />
                            {formik.touched.lastName && formik.errors.lastName ? (
                                <div>{formik.errors.lastName}</div>
                            ) : null}

                        </div>

                    </div>




                    <label htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.email}
                        placeholder='example@gmail.com'
                    />
                    {formik.touched.email && formik.errors.email ? (
                        <div>{formik.errors.email}</div>
                    ) : null}

                    {/* Password */}
                    <label htmlFor="password">Password</label>
                    <div style={{ position: "relative", width: "100%" }}>
                        <input
                            id="password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.password}
                            placeholder="Enter password"
                        />
                        <span onClick={() => setShowPassword(!showPassword)} style={{
                            position: "absolute",
                            right: "10px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            cursor: "pointer"
                        }}
                        >
                            {showPassword ? "🙈" :
                                < svg width="13" height="11" viewBox="0 0 13 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M0 5.25C0.178889 4.26222 0.569722 3.36972 1.1725 2.5725C1.77528 1.77528 2.51611 1.15111 3.395 0.7C4.31278 0.233334 5.285 0 6.31167 0C7.33833 0 8.31056 0.233334 9.22833 0.7C10.1072 1.15111 10.8481 1.77528 11.4508 2.5725C12.0536 3.36972 12.4444 4.26222 12.6233 5.25C12.4444 6.23778 12.0536 7.13028 11.4508 7.9275C10.8481 8.72472 10.1072 9.34889 9.22833 9.8C8.31056 10.2667 7.33833 10.5 6.31167 10.5C5.285 10.5 4.31278 10.2667 3.395 9.8C2.51611 9.34889 1.77528 8.72472 1.1725 7.9275C0.569722 7.13028 0.178889 6.23778 0 5.25ZM6.31167 8.16667C6.84056 8.16667 7.32861 8.03639 7.77583 7.77583C8.22306 7.51528 8.57694 7.16139 8.8375 6.71417C9.09806 6.26694 9.22833 5.77889 9.22833 5.25C9.22833 4.72111 9.09806 4.23306 8.8375 3.78583C8.57694 3.33861 8.22306 2.98472 7.77583 2.72417C7.32861 2.46361 6.84056 2.33333 6.31167 2.33333C5.78278 2.33333 5.29472 2.46361 4.8475 2.72417C4.40028 2.98472 4.04639 3.33861 3.78583 3.78583C3.52528 4.23306 3.395 4.72111 3.395 5.25C3.395 5.77889 3.52528 6.26694 3.78583 6.71417C4.04639 7.16139 4.40028 7.51528 4.8475 7.77583C5.29472 8.03639 5.78278 8.16667 6.31167 8.16667ZM6.31167 7C5.99278 7 5.69917 6.92222 5.43083 6.76667C5.1625 6.61111 4.95056 6.39917 4.795 6.13083C4.63944 5.8625 4.56167 5.56889 4.56167 5.25C4.56167 4.93111 4.63944 4.6375 4.795 4.36917C4.95056 4.10083 5.1625 3.88889 5.43083 3.73333C5.69917 3.57778 5.99278 3.5 6.31167 3.5C6.63056 3.5 6.92417 3.57778 7.1925 3.73333C7.46083 3.88889 7.67278 4.10083 7.82833 4.36917C7.98389 4.6375 8.06167 4.93111 8.06167 5.25C8.06167 5.56889 7.98389 5.8625 7.82833 6.13083C7.67278 6.39917 7.46083 6.61111 7.1925 6.76667C6.92417 6.92222 6.63056 7 6.31167 7Z" fill="#878A99" />
                                </svg>
                            }
                        </span>
                    </div>
                    {formik.touched.password && formik.errors.password ? (
                        <div>{formik.errors.password}</div>
                    ) : null}
                    {/* <ErrorMessage name="password" component="div" className={styles.error} /> */}


                    {/*confirm  Password */}
                    <label htmlFor="confirmpassword">Password</label>
                    <div style={{ position: "relative", width: "100%" }}>
                        <input
                            id="confirmpassword"
                            name="confirmpassword"
                            type={showPassword ? "text" : "password"}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.confirmpassword}
                            placeholder="Confirm password"
                        />
                        <span onClick={() => setShowPassword(!showPassword)} style={{
                            position: "absolute",
                            right: "10px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            cursor: "pointer"
                        }}
                        >
                            {showPassword ? "🙈" :
                                < svg width="13" height="11" viewBox="0 0 13 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M0 5.25C0.178889 4.26222 0.569722 3.36972 1.1725 2.5725C1.77528 1.77528 2.51611 1.15111 3.395 0.7C4.31278 0.233334 5.285 0 6.31167 0C7.33833 0 8.31056 0.233334 9.22833 0.7C10.1072 1.15111 10.8481 1.77528 11.4508 2.5725C12.0536 3.36972 12.4444 4.26222 12.6233 5.25C12.4444 6.23778 12.0536 7.13028 11.4508 7.9275C10.8481 8.72472 10.1072 9.34889 9.22833 9.8C8.31056 10.2667 7.33833 10.5 6.31167 10.5C5.285 10.5 4.31278 10.2667 3.395 9.8C2.51611 9.34889 1.77528 8.72472 1.1725 7.9275C0.569722 7.13028 0.178889 6.23778 0 5.25ZM6.31167 8.16667C6.84056 8.16667 7.32861 8.03639 7.77583 7.77583C8.22306 7.51528 8.57694 7.16139 8.8375 6.71417C9.09806 6.26694 9.22833 5.77889 9.22833 5.25C9.22833 4.72111 9.09806 4.23306 8.8375 3.78583C8.57694 3.33861 8.22306 2.98472 7.77583 2.72417C7.32861 2.46361 6.84056 2.33333 6.31167 2.33333C5.78278 2.33333 5.29472 2.46361 4.8475 2.72417C4.40028 2.98472 4.04639 3.33861 3.78583 3.78583C3.52528 4.23306 3.395 4.72111 3.395 5.25C3.395 5.77889 3.52528 6.26694 3.78583 6.71417C4.04639 7.16139 4.40028 7.51528 4.8475 7.77583C5.29472 8.03639 5.78278 8.16667 6.31167 8.16667ZM6.31167 7C5.99278 7 5.69917 6.92222 5.43083 6.76667C5.1625 6.61111 4.95056 6.39917 4.795 6.13083C4.63944 5.8625 4.56167 5.56889 4.56167 5.25C4.56167 4.93111 4.63944 4.6375 4.795 4.36917C4.95056 4.10083 5.1625 3.88889 5.43083 3.73333C5.69917 3.57778 5.99278 3.5 6.31167 3.5C6.63056 3.5 6.92417 3.57778 7.1925 3.73333C7.46083 3.88889 7.67278 4.10083 7.82833 4.36917C7.98389 4.6375 8.06167 4.93111 8.06167 5.25C8.06167 5.56889 7.98389 5.8625 7.82833 6.13083C7.67278 6.39917 7.46083 6.61111 7.1925 6.76667C6.92417 6.92222 6.63056 7 6.31167 7Z" fill="#878A99" />
                                </svg>
                            }
                        </span>
                    </div>
                    {formik.touched.confirmpassword && formik.errors.confirmpassword ? (
                        <div>{formik.errors.confirmpassword}</div>
                    ) : null}




                    <div className={styles.remeberMeForgotPassword}>
                        <div className={styles.RemberMe}>
                            <input
                                type="checkbox"
                                name="rememberMe"
                                onChange={formik.handleChange}
                                checked={formik.values.rememberMe}
                            />
                            <label htmlFor="rememberMe">Agree with <span>Terms & Conditions</span> </label>
                        </div>
                    </div>
                    <button type="submit">Sign Up</button>
                </form >
                <div className={styles.newAccount}>
                    <p>Already have an account?</p>
                    <NavLink to="/login" className={styles.logIn}>Login</NavLink>
                </div>
                <div className={styles.formButtons}>
                    <span>or</span>
                    <button >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_150_3768)">
                                <path d="M19.9905 10.1868C19.9905 9.36743 19.9224 8.76949 19.7752 8.14941H10.1992V11.8477H15.8201C15.7068 12.7668 15.0948 14.1509 13.7349 15.081L13.7159 15.2048L16.7436 17.4967L16.9534 17.5171C18.8798 15.7787 19.9905 13.2208 19.9905 10.1868Z" fill="#4285F4" />
                                <path d="M10.1992 19.9312C12.953 19.9312 15.2648 19.0453 16.9534 17.5173L13.7349 15.0812C12.8737 15.6681 11.7177 16.0777 10.1992 16.0777C7.50211 16.0777 5.21297 14.3393 4.39695 11.9365L4.27734 11.9464L1.12906 14.3271L1.08789 14.439C2.76508 17.6944 6.21016 19.9312 10.1992 19.9312Z" fill="#34A853" />
                                <path d="M4.39695 11.9363C4.18164 11.3163 4.05703 10.6518 4.05703 9.96535C4.05703 9.27878 4.18164 8.61443 4.38562 7.99435L4.37992 7.86229L1.19219 5.44336L1.08789 5.49183C0.396641 6.84275 0 8.35977 0 9.96535C0 11.5709 0.396641 13.0879 1.08789 14.4388L4.39695 11.9363Z" fill="#FBBC05" />
                                <path d="M10.1992 3.85336C12.1144 3.85336 13.4062 4.66168 14.1429 5.33718L17.0213 2.59107C15.2535 0.985496 12.953 0 10.1992 0C6.21016 0 2.76508 2.23672 1.08789 5.49214L4.38563 7.99466C5.21297 5.59183 7.50211 3.85336 10.1992 3.85336Z" fill="#EB4335" />
                            </g>
                            <defs>
                                <clipPath id="clip0_150_3768">
                                    <rect width="20" height="20" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                        Login with Google
                    </button>
                    <button>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20 10.0004C20 15.051 16.2562 19.2264 11.3926 19.904C10.9379 19.9671 10.4726 20 10.0004 20C9.45521 20 8.91988 19.9566 8.39856 19.8725C3.63662 19.1059 0 14.9774 0 10.0004C0 4.47746 4.47746 0 9.99965 0C15.5218 0 20 4.47746 20 10.0004Z" fill="#1877F2" />
                            <path d="M11.3925 8.02962V10.2081H14.0874L13.6607 13.1426H11.3925V19.9036C10.9378 19.9667 10.4725 19.9996 10.0003 19.9996C9.45511 19.9996 8.91978 19.9562 8.39846 19.8721V13.1426H5.91309V10.2081H8.39846V7.54263C8.39846 5.88899 9.73889 4.54785 11.3932 4.54785V4.54925C11.3981 4.54925 11.4023 4.54785 11.4073 4.54785H14.0881V7.08578H12.3364C11.8158 7.08578 11.3932 7.5083 11.3932 8.02892L11.3925 8.02962Z" fill="white" />
                        </svg>
                        Login with Facebook
                    </button>
                </div>
            </div >
        </>

    );
};
export default SignUpComonent