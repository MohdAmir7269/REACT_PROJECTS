import React from 'react'

const Card = ( props ) => {
    console.log(props.users);
    
  return (
    <div className='bg-amber-50 ml-4 text-black rounded-4xl inline-block p-6 text-center'>
        <img className='h-32 w-32 rounded-full mb-3' src={props.photo} alt="" />
        <h2 className='text-2xl font-semibold mb-4'>{props.username} </h2>
        <h3>{props.city} {props.age} </h3>
        <button className=' mt-5 rounded bg-emerald-500  text-teal-50  font-semibold'>Add Friend</button>
    </div>
  )
}

export default Card