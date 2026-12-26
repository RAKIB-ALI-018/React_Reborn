import React from 'react';
import { Star } from 'lucide-react';
import { useNavigate } from 'react-router';

const Cards = ({ item }) => {

    const navigate = useNavigate()

    return (
        <div className='w-80 h-90 bg-zinc-800 rounded-2xl flex flex-col transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/20'>

            <div className='w-full h-35 rounded-t-2xl '>
                <img className='w-full h-full object-cover rounded-t-2xl'
                    src={item.background_image} alt="" />
            </div>
            <div className='px-4 py-3 flex flex-1 flex-col justify-between'>
                <div className='flex items-center justify-between'>
                    <h1 className='font-bold text-[20px]'>{item.name}</h1>
                    <div className='flex gap-1'>
                        <Star size={20} className="fill-yellow-400 text-yellow-400" />
                        <h2 className='font-semibold text-[15px]'>{item.rating}</h2>
                    </div>

                </div>
                <p className='line-clamp-3 text-gray-400 text-[15px]'>In a world filled with mysteries and danger, players embark on an exciting adventure to explore unknown lands, battle powerful enemies, and uncover hidden secrets. With immersive gameplay, stunning visuals, and challenging missions, every decision shapes the journey.</p>
                <button 
                onClick={()=>navigate(`/gamesDetails/${item.id}`)} 
                className='w-full bg-white text-black py-2 rounded cursor-pointer transition-colors hover:bg-blue-500 hover:text-white'>
                    View Details
                </button>

                {/* useNavigate ka use hoga game ki details dekhne ke liye */}
            </div>


        </div>
    );
}

export default Cards;
