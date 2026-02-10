import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='flex flex-col items-center justify-center h-screen bg-[#F9FAFB]'>
        <h1 className='text-gray-900 text-3xl m-4'>Stay Organized. Get Things Done</h1>
        <p className='text-gray-500 text-2xl'>A simple and secure to-do list to boost your productivity.</p>
        <div className='m-4 flex gap-2'>
            <button><Link to='/signup' className='text-base py-2 px-4 rounded-2xl text-white bg-blue-500 shadow-md hover:bg-blue-600 transition duration-300 ease-in-out'>Sign Up</Link></button>
            <button><Link to='/login' className='text-base py-2 px-4 rounded-2xl text-white bg-blue-500 shadow-md hover:bg-blue-600 transition duration-300 ease-in-out'>Log In</Link></button>
        </div>
    </div>
  )
}

export default Home