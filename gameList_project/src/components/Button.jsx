import React, { useState } from 'react';

const Button = () => {
    const title = ["All Titles", "Trending Now", "New Releases", "RPG", "Action"]
    const [active, setActive] = useState("All Titles");
    


    return (
        <div className='flex gap-5'>
            {title.map((item)=>(
                <button
                key={item}
                type='button'
                onClick={()=>setActive(item)}
                className={`${active == item?'bg-blue-500 text-white' : 'bg-zinc-800 text-gray-400'}
                    px-3 py-2 rounded-2xl font-semibold `} >{item}</button>
            ))}
        </div>
    );
}

export default Button;
