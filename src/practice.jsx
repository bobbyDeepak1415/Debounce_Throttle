import React, { useEffect, useMemo, useState } from 'react'

const Practice = () => {

  const url="https://jsonplaceholder.typicode.com/users"

  const [item,setItem]=useState("")
  const [localValue,setLocalValue]=useState("")
  const [users,setUsers]=useState([])

  useEffect(()=>{
const fetchData=async()=>{
  const res=await fetch(url)
const response=await res.json()
setUsers(response)

}

fetchData()
  },[])


  const myThrottle=(func,delay)=>{
let lastRun=0

return function(...args){

  let timeNow=Date.now()

  if(timeNow-lastRun>delay){
    lastRun=now
    func(...args)
  }

}

  }

  const throttleFunc=useMemo(()=>{
return myThrottle((value)=>{
setItem(value)
},1000)
  },[])

  const handleChange=(e)=>{
  setLocalValue(e.target.value)
throttleFunc(e.target.value)


  }

  const filteredUsers=users.filter((user)=>user.name.toLowerCase().includes(item.toLowerCase()))

  return (
    <div>
      <h2>Users List</h2>
      <input value={localValue} onChange={handleChange}/>
      <ul>
        {filteredUsers.map((user)=>(
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default Practice
