import React, { useState, useEffect } from 'react';
import Form from './components/Form';
import Cards from './components/Cards';

const defaultUsers = [
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      phone: "9876543210",
      profession: "Web Developer"
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya@gmail.com",
      phone: "9876543211",
      profession: "UI/UX Designer"
    },
    {
      id: 3,
      name: "Aman Gupta",
      email: "aman@gmail.com",
      phone: "9876543212",
      profession: "Software Engineer"
    },
    {
      id: 4,
      name: "Sneha Kapoor",
      email: "sneha@gmail.com",
      phone: "9876543213",
      profession: "Data Analyst"
    },
    {
      id: 5,
      name: "Arjun Mehta",
      email: "arjun@gmail.com",
      phone: "9876543214",
      profession: "Frontend Developer"
    },
    {
      id: 6,
      name: "Ananya Singh",
      email: "ananya@gmail.com",
      phone: "9876543215",
      profession: "Graphic Designer"
    },
    {
      id: 7,
      name: "Karan Malhotra",
      email: "karan@gmail.com",
      phone: "9876543216",
      profession: "Backend Developer"
    },
    {
      id: 8,
      name: "Ishita Roy",
      email: "ishita@gmail.com",
      phone: "9876543217",
      profession: "Product Manager"
    },
    {
      id: 9,
      name: "Rohan Das",
      email: "rohan@gmail.com",
      phone: "9876543218",
      profession: "Cybersecurity Analyst"
    },
    {
      id: 10,
      name: "Meera Joshi",
      email: "meera@gmail.com",
      phone: "9876543219",
      profession: "Mobile App Developer"
    }
  ];

const App = () => {
  
  //*
  const [users, setUsers] = useState(()=>{
    const saved = localStorage.getItem('usersData');
    return saved? JSON.parse(saved): defaultUsers;
  });

  useEffect(() => {
    localStorage.setItem('usersData', JSON.stringify(users))
  }, [users]);
  //*



  return (
    <div>
      <Form users={users} setUsers={setUsers} />
      <Cards users={users} setUsers={setUsers} />


    </div>
  );
}

export default App;
