import React, { useEffect, useMemo, useState } from 'react'

const Practice = () => {

  const url="https://jsonplaceholder.typicode.com/users"

const [users,setUsers]=useState([])

const [item,setItem]=useState("")
const [localValue,setLocalValue]=useState("")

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


const myDebounce=(func,delay)=>{

  let timer=0

  return function(...args){
clearTimeout(timer)
let timer=setTimeout(()=>{
  func(...args)
},delay)
  }

}

const debounceFunc=useMemo(()=>{
  return myDebounce((value)=>{
setItem(value)
  },1000)
},[])


const handleChange=(e)=>{
  const value=e.target.value
  
  setLocalValue(value)
  debounceFunc(value)
  

}

  return (
    <div>
      <h2>

        UsersList:
      </h2>
<input value={item} onChange={handleChange}/>

      <ul>
        {users.map((user)=>{
          return <li key={user.id}>{user.name}</li>
        })}
      </ul>
    </div>
  )
}

export default Practice
