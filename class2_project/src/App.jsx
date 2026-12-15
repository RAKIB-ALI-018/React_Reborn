import React, { useState } from 'react';
import Card from './components/Card';

const App = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      name: "James Anderson",
      handle: "@jamesanderson",
      role: "Full Stack Developer",
      location: "New York, USA",
      bio: "Passionate developer who loves building creative digital experiences.",
      followers: 12500,
      following: 840,
      likes: 3400
    },
    {
      id: 2,
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      name: "Sophia Williams",
      handle: "@sophiaw",
      role: "UI/UX Designer",
      location: "London, UK",
      bio: "Turning complex ideas into simple and beautiful designs.",
      followers: 18200,
      following: 920,
      likes: 5600
    },
    {
      id: 3,
      image: "https://randomuser.me/api/portraits/men/75.jpg",
      name: "Daniel Smith",
      handle: "@danielsmith",
      role: "Software Engineer",
      location: "Toronto, Canada",
      bio: "Coding enthusiast, problem solver and technology explorer.",
      followers: 9800,
      following: 650,
      likes: 2100
    },
    {
      id: 4,
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      name: "Olivia Brown",
      handle: "@oliviabrown",
      role: "Content Creator",
      location: "Los Angeles, USA",
      bio: "Creating content, sharing stories and inspiring people.",
      followers: 45200,
      following: 1200,
      likes: 12800
    },
    {
      id: 5,
      image: "https://randomuser.me/api/portraits/men/46.jpg",
      name: "Ethan Miller",
      handle: "@ethanmiller",
      role: "Photographer",
      location: "Paris, France",
      bio: "Capturing moments that tell stories without words.",
      followers: 22100,
      following: 780,
      likes: 7400
    },
    {
      id: 6,
      image: "https://randomuser.me/api/portraits/women/12.jpg",
      name: "Isabella Garcia",
      handle: "@isabellag",
      role: "Digital Marketer",
      location: "Madrid, Spain",
      bio: "Helping brands grow through creativity and strategy.",
      followers: 15600,
      following: 1100,
      likes: 4300
    },
    {
      id: 7,
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      name: "Noah Wilson",
      handle: "@noahwilson",
      role: "Entrepreneur",
      location: "Dubai, UAE",
      bio: "Building ideas into businesses. Dream big, work harder.",
      followers: 38500,
      following: 950,
      likes: 9200
    },
    {
      id: 8,
      image: "https://randomuser.me/api/portraits/women/32.jpg",
      name: "Ava Martinez",
      handle: "@avamartinez",
      role: "Fashion Designer",
      location: "Milan, Italy",
      bio: "Fashion is my language and creativity is my identity.",
      followers: 29400,
      following: 1450,
      likes: 8100
    },
    {
      id: 9,
      image: "https://randomuser.me/api/portraits/men/52.jpg",
      name: "Lucas Johnson",
      handle: "@lucasjohnson",
      role: "Product Manager",
      location: "Sydney, Australia",
      bio: "Connecting people, technology and meaningful ideas.",
      followers: 11200,
      following: 720,
      likes: 2800
    },
    {
      id: 10,
      image: "https://randomuser.me/api/portraits/women/55.jpg",
      name: "Mia Thompson",
      handle: "@miathompson",
      role: "Software Developer",
      location: "Berlin, Germany",
      bio: "Learning something new every day and creating cool stuff.",
      followers: 19800,
      following: 890,
      likes: 6100
    },
    {
      id: 11,
      image: "https://randomuser.me/api/portraits/men/41.jpg",
      name: "Alexander Lee",
      handle: "@alexlee",
      role: "Data Scientist",
      location: "Singapore",
      bio: "Turning raw data into meaningful insights and solutions.",
      followers: 8700,
      following: 560,
      likes: 1900
    },
    {
      id: 12,
      image: "https://randomuser.me/api/portraits/women/23.jpg",
      name: "Emily Davis",
      handle: "@emilydavis",
      role: "Creative Director",
      location: "Amsterdam, Netherlands",
      bio: "Creative mind with a passion for art, design and innovation.",
      followers: 32100,
      following: 1350,
      likes: 10500
    }
  ]);

  return (
    <div className='p-4 flex flex-wrap gap-2 justify-center'>
      <Card users={users} setUsers={setUsers} />
    </div>
  );
}

export default App;
