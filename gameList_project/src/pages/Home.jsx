import React, { useEffect } from 'react';
import { api } from '../config/api';
import Button from '../components/Button';
import Cards from '../components/Cards';
import { useLoaderData } from 'react-router';

const Home = () => {
    const {data} = useLoaderData()
    console.log(data)

    return (
        <div >
            <div className="px-6 py-8">
                <h1 className="text-5xl font-black tracking-tight text-white">
                    Explore the Metaverse
                </h1>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-400">
                    Discover your next obsession from our meticulously curated database of the world's most legendary titles.
                </p>
            </div>


            <div className="px-6 py-8">
                <Button />
            </div>


            <div className="px-6 grid grid-cols-4 gap-4">
                {data.results.map((item)=>(
                    <Cards key={item.id} item={item}/>
                ))}
            </div>


        </div>
    );
}

export default Home;
