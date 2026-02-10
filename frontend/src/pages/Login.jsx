import React, {useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [credentials, setCredentials] = useState({
        email: '',
        password: ''
    })
    const [message, setMessage] = useState("")
    const navigate = useNavigate()

    const handleChange = (e) =>{
        const {name, value} = e.target
        setCredentials({
            ...credentials,
            [name]: value
        })
    }

    const handleSubmit = async (e)=>{
        e.preventDefault()
        
        try {
            const res = await axios.post("http://127.0.0.1:8000/api/token/", {
                email: credentials.email,
                password: credentials.password
            })
            localStorage.setItem('token', res.data.access)
            localStorage.setItem('refreshToken', res.data.refresh)

            const token = localStorage.getItem('token')
            if (token) {
                navigate('/dashboard')
            }
        } catch(error) {
            setMessage("Invalid Email or Password")
            console.error(error)
        }
    }

  return (
    <div className='bg-gradient-to-r from-blue-100 via-white to-blue-100 min-h-screen flex flex-col items-center justify-center'>
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">Login to Your Account</h2>

        <form onSubmit={handleSubmit} className='border-2 p-10 bg-white shadow-xl rounded-2xl w-full max-w-md'>
            <input placeholder='Email Address' type="email" name="email" id="email" value={credentials.email} onChange={handleChange} className='w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' />
            <input placeholder='Password' type="password" name="password" id="password" value={credentials.password} onChange={handleChange} className='w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' />
            <button type='submit' className='w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition duration-300'>Log In</button>
            <p className="text-sm text-center text-gray-600 mt-4">Don’t have an account? <Link to="/signup" className="text-blue-600 hover:underline">Sign Up</Link></p>
            <p className='text-red-500 text-sm text-center'>{message}</p>
        </form>
    </div>
  )
}

export default Login