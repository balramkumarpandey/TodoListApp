import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'


const Signup = () => {
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        confirm_password: "",
        first_name: "",
        last_name: "",
        date_of_birth: "",
    })
    const navigate = useNavigate()

    const [message, setMessage] = useState("")

    const handleChange = (e) =>{
        const {name, value} = e.target
        setForm({
            ...form,
            [name]: value
        })
    }

    const handleSubmit = (e)=>{
        e.preventDefault()

        axios.post("http://127.0.0.1:8000/api/register/", form)
        .then((res)=>{
            if(res.status === 201) {
                navigate('/login')
            }
            else {
                setMessage("Failed to create User")
            }
        })
        .catch((error)=>{
            setMessage("Failed to create User")
            console.error("Signup error:", error)
        })
    }
  return (
    <div className='bg-gradient-to-r from-blue-100 via-white to-blue-100 min-h-screen text-center flex flex-col items-center justify-center'>
         <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">Create Your Account</h2>
        
        <form onSubmit={handleSubmit} className='flex flex-col items-center border-2 p-10 bg-white shadow-xl rounded-2xl w-full max-w-md'>
            <input type="text" name="username" value={form.username} onChange={handleChange} placeholder='Username' className='w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' />
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder='Email' className='w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' />
            <input type="password" name="password" value={form.password} onChange={handleChange}  placeholder='Password' className='w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' />
            <input type="password" name="confirm_password" value={form.confirm_password} onChange={handleChange} placeholder='Confirm Password' className='w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' />
            <input type="text" name="first_name" value={form.first_name} onChange={handleChange} placeholder='First name' className='w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' />
            <input type="text" name="last_name" value={form.last_name} onChange={handleChange} placeholder='Last name' className='w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' />

            <label htmlFor="date_of_birth" className="w-full text-left text-sm text-gray-600 mb-1">Date of Birth</label>
            <input type="date" name="date_of_birth" value={form.date_of_birth} onChange={handleChange} className='w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' />

            <button type="submit" className='w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition duration-300'>Sign Up</button>
            <p className="text-sm text-center text-gray-600 mt-4">If you have an account <Link to="/login" className="text-blue-600 hover:underline">Log In</Link></p>
            <p className='text-red-500 text-sm text-center'>{message}</p>
        </form>
    </div>
  )
}

export default Signup