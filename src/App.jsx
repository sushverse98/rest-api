import React, { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {

  const [users, setUsers] = useState([])
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  //GET USERS
  useEffect(() => {
    axios.get("http://localhost:5000/users")
    .then((res)=>setUsers(res.data))
    .catch((err)=>console.log(err))
  },[])

  //ADD USER
  const addUser = async () => {
    if (!name || !email)
      return alert("All fields required!")

    const res = await axios.post("http://localhost:5000/users",{name, email});

    setUsers([...users,res.data])
    setName("")
    setEmail("")
  }

  //DELETE USER
  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:5000/users/${id}`)
    setUsers(users.filter((u) => u._id !== id))
  }

  //UPDATE USER
  const updateUser = async (id) => {
     const newName = prompt("Enter updated name: ");
     const newEmail = prompt("Enter updated email: ");

     const res = await axios.put(`http://localhost:5000/users/${id}`,{
      name: newName,
      email: newEmail
     });

     setUsers(users.map((u) => (u._id === id ? res.data : u)))
  }

  return (
    <>
      <h1>MERN REACT API (AXIOS)</h1>

      <input
      placeholder='enter name'
      value={name}
      onChange={(e) => setName(e.target.value)} />
      <br /> <br />

      <input
      placeholder='enter email'
      value={email}
      onChange={(e) => setEmail(e.target.value)} />
      <br /> <br />

      <button onClick={addUser}>Add User</button>

      <ul>
        {users.map((u) => (
          <li key={u._id}>{u.name} ({u.email})
          <button onClick={()=>updateUser(u._id)}>Update</button>
          <button onClick={()=>deleteUser(u._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App
