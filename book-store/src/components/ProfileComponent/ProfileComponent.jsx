import styles from './ProfileComponent.module.css'
import * as Yup from 'yup';
import { ErrorMessage, useFormik } from 'formik';
import { useState, useEffect } from 'react';
import { fetchUser } from '../../services/users/fetchusers.http';
import useUsers from '../../hooks/useUsers';
import Swal from 'sweetalert2'
import { QueryClient, useQuery } from '@tanstack/react-query';

function ProfileComponent() {
    const queryClient = new QueryClient()
     const query = useQuery({
    queryKey: ['receiveData'],
    queryFn: fetchUser
    },
  )
    const user = useUsers()
    // Pass the useFormik() hook initial form values and a submit function that will
    // be called when the form is submitted
    const formik = useFormik({
        initialValues: {
            firstName: user?.firstName || '',
            lastName: user?.lastName || '',
            email: user?.email || '',
            phone: user?.phone || '',
            address: {
                address: user?.address?.address || '',
                city: user?.address?.city || '',
                state: user?.address?.state || '',
                country: user?.address?.country || '',
                postalCode: user?.address?.postalCode || ''
            },
        }, validationSchema: Yup.object({
            firstName: Yup.string(),
            lastName: Yup.string(),
            email: Yup.string(),
            phone: Yup.string(),
            address: Yup.object({
                address: Yup.string(),
                city: Yup.string(),
                state: Yup.string(),
                country: Yup.string(),
                postalCode: Yup.string(),
            })

        }),
        onSubmit: values => {
            Swal.fire({
                title: 'warning!',
                text: 'Im using a public api called dummyjson, which doesnt allow updating profile',
                icon: 'warning',
                confirmButtonText: 'ok'
            })
        },
        enableReinitialize: true,
    });
    return (
        <>
            <div className={styles.LoginSection}>
                <h3>General information</h3>
                <form onSubmit={formik.handleSubmit}>
                    <div className={styles.firstNameLastName}>
                        <div className={styles.firstName}>
                            <label htmlFor="firstName">First Name</label>
                            <input
                                id="firstName"
                                name="firstName"
                                type="text"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.firstName}
                            />
                            {formik.touched.firstName && formik.errors.firstName ? (
                                <div>{formik.errors.firstName}</div>
                            ) : null}
                        </div>
                        <div className={styles.lastName}>
                            {/* lastname */}
                            <label htmlFor="lastName">Last Name</label>
                            <div style={{ position: "relative", width: "100%" }}>
                                <input
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.lastName}
                                // placeholder="Enter password"
                                />
                            </div>
                            {formik.touched.lastName && formik.errors.lastName ? (
                                <div>{formik.errors.lastName}</div>
                            ) : null}
                        </div>
                    </div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.email}
                    // placeholder='example@gmail.com'
                    />
                    {formik.touched.email && formik.errors.email ? (
                        <div>{formik.errors.email}</div>
                    ) : null}


                    <label htmlFor="phone">Phone number</label>
                    <input
                        id="phone"
                        name="phone"
                        type="text"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.phone}
                    />
                    {formik.touched.phone && formik.errors.phone ? (
                        <div>{formik.errors.phone}</div>
                    ) : null}


                    <label htmlFor="address">Address</label>
                    <input
                        id="address"
                        name="address"
                        type="text"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={`${formik.values.address.address}, ${formik.values.address.city}`}

                    // placeholder='example@gmail.com'
                    />
                    {formik.touched.address && formik.errors.address ? (
                        <div>{formik.errors.address}</div>
                    ) : null}

                    <button type="submit">Update information </button>
                </form >

            </div >
        </>

    )
}
export default ProfileComponent