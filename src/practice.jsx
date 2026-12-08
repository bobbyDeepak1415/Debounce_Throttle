import React, { useEffect, useState } from 'react'

const Practice = () => {

  const url="https://jsonplaceholder.typicode.com/users"

const [users,setUsers]=useState([])

useEffect(()=>{
const fetchData=async()=>{
  try{

    const res=await fetch(url)
    const response=await res.json()
    setUsers(response)
  }catch(err){
    console.error("failed to fetc...",err)
  }

}

fetchData()
},[])


  return (
    <div>
      <h2>

        UsersList
      </h2>
      <ul>
        {users.map((user)=>{
          return <li key={user.id}>{user.name}</li>
        })}
      </ul>
    </div>
  )
}

export default Practice
