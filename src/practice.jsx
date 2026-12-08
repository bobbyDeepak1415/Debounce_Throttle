import React, { useEffect, useState } from 'react'

const Practice = () => {

  const url="https://jsonplaceholder.typicode.com/users"

  const [item,setItem]=useState("")
  const [users,setUsers]=useState([])

  useEffect(()=>{
const fetchData=async()=>{
  const res=await fetch(url)
const response=await res.json()
setUsers(response)

}

fetchData()
  },[])


  return (
    <div>
      <h2>Users List</h2>
      <input value={item}/>
      <ul>
        {users.map((user)=>(
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default Practice
