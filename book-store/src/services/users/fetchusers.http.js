import Cookies from "js-cookie";
import Swal from 'sweetalert2';
const fetchUser = async () => {
    const token = Cookies.get("accessToken")
    console.log("Saved token:", Cookies.get("accessToken"));
    if (!token) {
        console.error("no token found")
        return;
    }
    try {
        const res = await fetch('https://dummyjson.com/auth/me', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`, // Pass JWT via Authorization header
            },
            // credentials: 'include' // Include cookies (e.g., accessToken) in the request
        })
        const data = await res.json()
        console.log(data)
        // SetUser(data)
        return data
    }
    catch (err) {
        console.error("error is ", err)
        // Swal.fire({
        //     title: 'Error!',
        //     text: 'Im using a public api called dummyjson, which doesnt allow updating profile ',
        //     icon: 'error',
        //     confirmButtonText: 'Cool'
        // })
    }
}
export { fetchUser }