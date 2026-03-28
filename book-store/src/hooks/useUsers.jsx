import React, { useEffect, useState } from 'react'
import { fetchUser } from '../services/users/fetchusers.http'

export default function useUsers() {
    const [user, SetUser] = useState(null)
    useEffect(() => {
        const initUsers = async () => {
            const data = await fetchUser()
            SetUser(data)
        }
        initUsers()
    }, [])
      return user 
    
}
