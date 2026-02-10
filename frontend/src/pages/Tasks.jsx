import React, { useEffect, useState } from 'react'
import InstanceAxios from '../components/InstanceAxios'
import { useNavigate } from 'react-router-dom'

const Tasks = () => {
    const [tasks, setTasks] = useState([])
    const navigate = useNavigate()
    const [openTaskId, setOpenTaskId] = useState(null)
    
    const fetchTasks = () =>{
      InstanceAxios.get('/todo/')
      .then((res)=>{
        setTasks(res.data)
      })
      .catch((error)=>{
        console.log('Notes error: ', error)
        navigate('/login')
      })
    }

    useEffect(()=>{
        fetchTasks()
    },[])
    
    // Description hide and show bar
    const toggleDescription = (id)=>{
      setOpenTaskId(openTaskId === id ? null: id);
    }

    
  // Update Task Completion
  const handleComplete = async (todo) => {
    try {
      const updatedTask = {
      task: todo.task,
      description: todo.description,
      reminder: todo.reminder,
      is_completed: true
    }
      await InstanceAxios.put(`/todo/${todo.id}/`, updatedTask)

      // Refresh tasks or update UI manually
      fetchTasks()
    } catch (error) {
      console.error("Error updating task:", error)
      alert('Error updating task')
    }
  }

    

  return (
    <div className='border-2 p-10 bg-white shadow-xl rounded-2xl w-full max-w-xl mx-auto mt-10'>
      <h2 className='text-2xl font-semibold text-center mb-6 text-blue-700'>Your Tasks</h2>
      <ul className='list-decimal space-y-4'>
        {tasks.map((todo) => (
          <li key={todo.id} className='text-gray-900 text-lg'>
            <div>
              <span>{todo.task}</span>
              <button onClick={()=> toggleDescription(todo.id)} className='text-sm text-blue-500 underline hover:text-blue-700 mx-1'>{openTaskId === todo.id ? 'Hide Description': 'Show Description'}</button>
              {!todo.is_completed && (
                  <input
                    type="checkbox"
                    onChange={() => handleComplete(todo)}
                    className='ml-2'
                  />
                )}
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

export default Tasks