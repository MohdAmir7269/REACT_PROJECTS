import React from 'react'
import Card from './Component/Card'

const App = () => {

  const users = [
    {
      "id": 1,
      "name": "Amit Sharma",
      "age": 25,
      "city": "Delhi",
      "number": "+91-9876543210",
      "email": "amit.sharma@gmail.com",
      "profession": "Frontend Developer",
      "profilePhoto": "https://randomuser.me/api/portraits/men/1.jpg"
    },
    {
      "id": 2,
      "name": "Priya Verma",
      "age": 23,
      "city": "Mumbai",
      "number": "+91-9123456780",
      "email": "priya.verma@gmail.com",
      "profession": "UI/UX Designer",
      "profilePhoto": "https://randomuser.me/api/portraits/women/2.jpg"
    },
    {
      "id": 3,
      "name": "Rahul Singh",
      "age": 28,
      "city": "Bangalore",
      "number": "+91-9988776655",
      "email": "rahul.singh@gmail.com",
      "profession": "MERN Stack Developer",
      "profilePhoto": "https://randomuser.me/api/portraits/men/3.jpg"
    },
    {
      "id": 4,
      "name": "Neha Patel",
      "age": 26,
      "city": "Ahmedabad",
      "number": "+91-9090909090",
      "email": "neha.patel@gmail.com",
      "profession": "Digital Marketer",
      "profilePhoto": "https://randomuser.me/api/portraits/women/4.jpg"
    },
    {
      "id": 5,
      "name": "Arjun Mehta",
      "age": 30,
      "city": "Pune",
      "number": "+91-9898989898",
      "email": "arjun.mehta@gmail.com",
      "profession": "Product Manager",
      "profilePhoto": "https://randomuser.me/api/portraits/men/5.jpg"
    }
  ]


  return (
    <>
      <div className='p-10'>
     {users.map((elem, idx) => {
  return (
    <Card
      key={elem.id}
      username={elem.name}
      age={elem.age}
      prof={elem.profession}
      email={elem.email}
      city={elem.city}
      id={elem.id}
      photo={elem.profilePhoto}
    />
  )
})}

      </div>
    </>
  )
}

export default App