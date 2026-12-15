import React from 'react';

const Cards = ({ users, setUsers }) => {

    const deleteHandler = (id)=>{
        setUsers((prev)=>prev.filter((user)=>user.id!==id))
        //filter har user ko check karta hai. Condition user.id !== id ka matlab: "jiski id click wali id se alag hai, usko rakho." Jiski id same hai, wo list se nikal jaata hai. Result ek naya array hota hai, jo setUsers mein chala jaata hai.
       
    }
    
    return (
        <div className='p-2 gap-2 grid grid-cols-4'>
            {users.map((user)=> (
            <div key = {user.id} className='w-full h-60 bg-blue-300 flex flex-col justify-center items-center gap-2 rounded-2xl'>
                <h1>{user.name}</h1>
                <h2>{user.email}</h2>
                <h2>{user.phone}</h2>
                <h2>{user.profession}</h2>
                <button 
                onClick={()=>deleteHandler(user.id)}

                className='bg-red-800 text-white font-semibold px-3 py-2 rounded-2xl active:scale-95'> Delete</button>
            </div>
        ))}
        </div>
    );
}

export default Cards;
