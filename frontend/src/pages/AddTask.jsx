import React, { useState } from 'react'
import InstanceAxios from '../components/InstanceAxios'
import { useNavigate } from 'react-router-dom'

const AddTask = () => {
    const [todo, setTodo] = useState({
        task: "",
        description: "",
        reminder: ""
    })

    const navigate = useNavigate()

    const handleChange = (e) =>{
        const {name, value} = e.target
        setTodo({
            ...todo,
            [name]: value
        })
    }

    const addTask = async (e) =>{
        e.preventDefault()
        try {
            const res = await InstanceAxios.post('/todo/', todo)
            if (res.status === 201) {
                navigate('/dashboard')
            } else {
                alert('Failed to create task')
            }
        } catch (error) {
            console.error("Error:", error)
            alert(error.response?.data?.message || 'Failed to create task')
        }
    }

  return (
    <form onSubmit={addTask} className="border border-gray-200 p-8 bg-white shadow-xl rounded-2xl w-full max-w-xl mx-auto mt-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Add New Task</h2>

        <div className="flex flex-col gap-4">
            <input
            type="text"
            name="task"
            value={todo.task}
            onChange={handleChange}
            placeholder="What's your task today?"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-400"
            />

            <textarea
            name="description"
            value={todo.description}
            onChange={handleChange}
            rows="5"
            placeholder="Write task details here..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-400"
            ></textarea>

            <div>
                <label htmlFor="reminder" className="block text-sm text-gray-600 mb-1">
                Reminder Date & Time
                </label>
                <input
                type="datetime-local"
                name="reminder"
                value={todo.reminder}
                onChange={handleChange}
                id="reminder"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                />
            </div>
        </div>

        <button
            type="submit"
            className="mt-6 w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition duration-300"
        >
            Add Task
        </button>
</form>
  )
}

export default AddTask