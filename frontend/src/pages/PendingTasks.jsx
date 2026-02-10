import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InstanceAxios from '../components/InstanceAxios'

const PendingTasks = () => {

    const [tasks, setTasks] = useState([])
    const navigate = useNavigate()
    const [openTaskId, setOpenTaskId] = useState(null)

    useEffect(()=> {
        const fetchData = ()=>{
            InstanceAxios.get('/todo/')
            .then((res)=>{
                const Response = res.data
                const filterRes = Response.filter((task)=> task.is_completed != true)
                setTasks(filterRes)
            })
            .catch((error)=>{
                console.log('Notes error:', error)
                navigate('/dashboard')

            })
        }

        fetchData()
    }, [])

    const toggleDescription = (id)=>{
      setOpenTaskId(openTaskId === id ? null: id);
    }

  return (
        <div className='border-2 p-10 bg-white shadow-xl rounded-2xl w-full max-w-md mx-auto mt-10'>
            <h2 className='text-2xl font-semibold text-center mb-6 text-blue-700'>Pending Tasks</h2>
            <ul className='list-decimal space-y-4'>
                {tasks.map((todo) => (
                <li key={todo.id} className='text-gray-900 text-lg'>
                    <div>
                    <span>{todo.task}</span>
                    <button onClick={()=> toggleDescription(todo.id)} className='text-sm text-blue-500 underline hover:text-blue-700 mx-1'>{openTaskId === todo.id ? 'Hide Description': 'Show Description'}</button>
                    </div>
                    {/* Dropdown for description */}
                    {openTaskId === todo.id && (
                    <div className='mt-2 text-sm text-gray-600 bg-gray-100 p-3 rounded'>{todo.description || 'No description provided.'}</div>
                    )}
                </li>
                ))}
            </ul>
        </div>
  )
}

export default PendingTasks