import React from 'react'
import Tasks from './Tasks'
import { Link, Outlet } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {

  const navigate = useNavigate()


  const logoutTodo = () =>{
    localStorage.clear()
    alert('Logged out Successfully')
    setTimeout(()=>{
      navigate('/')
    }, 1000)
  }

  return (
    <div className='bg-gradient-to-r from-blue-100 via-white to-blue-100 min-h-screen flex flex-row p-10'>

      <div className="min-h-screen w-64 bg-white border-r-2 shadow-lg p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold text-blue-600 mb-6">Menu</h2>
          <ul className="space-y-4">
            <li>
              <Link
                to="/dashboard"
                className="block py-2 px-4 rounded hover:bg-blue-100 text-gray-800 font-medium transition duration-200"
              >
                My Tasks
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard/completed"
                className="block py-2 px-4 rounded hover:bg-blue-100 text-gray-800 font-medium transition duration-200"
              >
                Completed
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard/pending"
                className="block py-2 px-4 rounded hover:bg-blue-100 text-gray-800 font-medium transition duration-200"
              >
                Pending
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard/addtask"
                className="block py-2 px-4 rounded hover:bg-blue-100 text-gray-800 font-medium transition duration-200"
              >
                Create Task
              </Link>
            </li>
            <li onClick={logoutTodo}>
              <Link
                to=""
                className="block py-2 px-4 rounded hover:bg-red-100 text-red-600 font-medium transition duration-200"
              >
                Logout
              </Link>
            </li>
          </ul>
        </div>
      </div>

        <div className='w-full'>
          <h1 className='text-2xl font-bold text-center text-gray-900 mb-6'>Good Morning 👋</h1>
          <Outlet />
        </div>

    </div>
  )
}

export default Dashboard