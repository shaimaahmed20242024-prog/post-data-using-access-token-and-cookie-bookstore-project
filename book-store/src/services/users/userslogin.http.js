import Cookies from "js-cookie";
import Swal from 'sweetalert2';
const loginUser = async (values, navigate) => {
    // const [errorMessage, setErrorMessage] = useState(false)

    const res = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: values.username,
            password: values.password,
            expiresInMins: 60, // optional, defaults to 60
        }),
        // credentials: 'include' // Include cookies (e.g., accessToken) in the request
    })
    const data = await res.json();
    console.log("login response", data)
    if (res.ok) {
        Cookies.set('accessToken', data.accessToken, {
            expires: values.rememberMe ? 7 : null,
        })
        console.log(data)
        navigate("/profile");
    }
    else {
        console.log("login failed", data)
        Swal.fire({
            title: 'Error!',
            text: 'Incorrect username or password you must take this data from get user by token endpoint from dummyjson',
            icon: 'error',
            confirmButtonText: 'try again'
        })
        // setErrorMessage(data.message||"invalid username or password")
    }
}
export { loginUser }