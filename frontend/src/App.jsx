import React from "react"
import Home from "./components/Home"
import { Route, Routes } from "react-router-dom"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Dashboard from "./pages/Dashboard"
import Tasks from "./pages/Tasks"
import CompletedTasks from "./pages/CompletedTasks"
import PendingTasks from "./pages/PendingTasks"
import AddTask from "./pages/AddTask"


function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Tasks />} />
          <Route path="completed" element={<CompletedTasks />} />
          <Route path="pending" element={<PendingTasks />} />
          <Route path="addtask" element={<AddTask />} />
        </Route>

      </Routes>
    </>
  )
}

export default App