import React, {useState, useEffect} from 'react';

const Form = ({ users, setUsers }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [profession, setProfession] = useState('');

    
    const submitHandler = (e)=> {
        e.preventDefault();
        setUsers((prev)=>[...prev, {id:Date.now(), name, email, phone, profession}])

        setName('')
        setEmail('')
        setPhone('')
        setProfession('')

    }
 
    return (
        <div>
            <form onSubmit={submitHandler} className='w-screen flex flex-wrap gap-2 justify-center bg-black p-2'>
                <input required value={name} onChange={(e)=>setName(e.target.value)} type="text" placeholder='Enter Full Name'
                    className='w-[40vw] h-[5vh]  border rounded-xl text-xl placeholder:text-center p-1' />

                <input required value={email} onChange={(e)=>setEmail(e.target.value)} type="email" placeholder='Enter Email'
                    className='w-[40vw] h-[5vh]  border rounded-xl text-xl placeholder:text-center p-1' />

                <input required value={phone} onChange={(e)=>setPhone(e.target.value)} type="number" placeholder='Enter Phone Number'
                    className='w-[40vw] h-[5vh]  border rounded-xl text-xl placeholder:text-center p-1' />

                <input required value={profession} onChange={(e)=>setProfession(e.target.value)} type="text" placeholder='Enter Profession'
                    className='w-[40vw] h-[5vh]  border rounded-xl text-xl placeholder:text-center p-1' />

                <button type="submit"
                    
                    className='bg-red-500 text-white px-4 py-2 rounded-2xl w-[30vw] active:scale-95'
                >Submit</button>

            </form>

        </div>
    );
}

export default Form;
