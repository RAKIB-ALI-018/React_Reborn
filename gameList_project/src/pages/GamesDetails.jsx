import React from 'react';
import { Link, useLoaderData } from 'react-router';
import {
    ShoppingCart, Heart, Star, StarHalf, FileText, MonitorSmartphone,
    Shapes, Users, Info, Gamepad2, Languages, Share2, Globe,
} from 'lucide-react';

const HERO = 'https://plus.unsplash.com/premium_photo-1682141882061-c7676602e111?w=2400&auto=format&fit=crop&q=80';
const SHOT = 'https://plus.unsplash.com/premium_photo-1677870728119-52aef052d7ef?w=900&auto=format&fit=crop&q=80';

const info = [
    { icon: MonitorSmartphone, label: 'Platforms', value: 'PC, PS5, Xbox Series X' },
    { icon: Shapes, label: 'Genre', value: 'Action RPG, Open World' },
    { icon: Users, label: 'Players', value: 'Single-player' },
];
const ratings = [{ star: 5, percent: 90 }, { star: 4, percent: 6 }, { star: 3, percent: 2 }];
const tags = ['RPG', 'Sci-fi', 'Open World', 'Cyberpunk', 'Nudity'];
const footer = {
    Explore: ['Top Rated', 'New Releases', 'Indie Gems'],
    Support: ['Help Center', 'Safety Center', 'Community Guidelines'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};
const panel = 'rounded-xl border border-slate-800 bg-slate-900/70 p-5';

const GamesDetails = () => {

    const { data } = useLoaderData()
    console.log(data)

    return (
        <div className='bg-black text-white'>
            <main className='mx-auto max-w-6xl px-4 py-6'>

                {/* Hero */}
                <section className='relative h-[60vh] min-h-96 overflow-hidden rounded-2xl'>
                    <img src={data.background_image} alt='Cyberpunk 2077' className='h-full w-full object-cover' />
                    <div className='absolute inset-0 flex flex-wrap content-end items-end justify-between gap-4 bg-linear-to-t from-black via-black/30 to-transparent p-6 md:p-10'>
                        <div>
                            <div className='flex items-center gap-3'>
                                <span className='rounded bg-blue-500 px-2.5 py-1 text-xs font-bold uppercase tracking-wide'>Editor's Choice</span>
                                <span className='flex items-center gap-1.5 font-semibold'>
                                    <Star size={15} className='fill-yellow-400 text-yellow-400' />{data.rating}
                                </span>
                            </div>
                            <h1 className='mt-2 text-4xl font-black tracking-tight md:text-6xl'>{data.name}</h1>
                            <p className='mt-2 text-slate-300'>CD Projekt Red • Dec 10, 2020</p>
                        </div>
                        <div className='flex flex-wrap gap-3'>
                            <button type='button' className='flex cursor-pointer items-center gap-3 rounded-xl bg-blue-500 px-8 py-3 font-semibold hover:bg-blue-600'>
                                <ShoppingCart size={20} className='fill-white' /> Buy Now
                            </button>
                            <button type='button' className='flex cursor-pointer items-center gap-3 rounded-xl border border-zinc-700 bg-zinc-800/80 px-6 py-3 font-semibold hover:bg-zinc-700'>
                                <Heart size={20} /> Add to Favorites
                            </button>
                        </div>
                    </div>
                </section>

                <div className='mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3'>
                    {/* Left column */}
                    <div className='lg:col-span-2'>
                        <h2 className='flex items-center gap-2 text-xl font-bold'>
                            <FileText size={20} className='text-blue-500' /> About the Game
                        </h2>
                        <div className='mt-4 space-y-4 leading-relaxed text-slate-400'>
                            {data.description_raw}
                        </div>

                        <div className='mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3'>
                            {info.map(({ icon: Icon, label, value }) => (
                                <div key={label} className='rounded-xl border border-slate-800 bg-slate-900/70 p-4'>
                                    <Icon size={20} className='text-blue-500' />
                                    <p className='mt-2 text-xs text-slate-500'>{label}</p>
                                    <p className='text-sm font-semibold'>{value}</p>
                                </div>
                            ))}
                        </div>

                        <h2 className='mt-10 text-xl font-bold'>Media Gallery</h2>
                        <div className='mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2'>
                            {[HERO, SHOT].map((src) => (
                                <img key={src} src={src} alt='Screenshot' loading='lazy' className='aspect-video w-full rounded-xl object-cover' />
                            ))}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className='space-y-6'>
                        <div className={panel}>
                            <h3 className='font-bold'>Player Reviews</h3>
                            <div className='mt-4 flex items-center gap-4'>
                                <span className='text-5xl font-black text-blue-500'>4.9</span>
                                <div>
                                    <div className='flex text-blue-500'>
                                        {[1, 2, 3, 4].map((n) => <Star key={n} size={18} className='fill-blue-500' />)}
                                        <span className='relative'>
                                            <Star size={18} />
                                            <StarHalf size={18} className='absolute inset-0 fill-blue-500' />
                                        </span>
                                    </div>
                                    <p className='text-sm text-slate-500'>154,230 reviews</p>
                                </div>
                            </div>
                            <div className='mt-5 space-y-2'>
                                {ratings.map(({ star, percent }) => (
                                    <div key={star} className='flex items-center gap-3 text-xs'>
                                        <span className='w-3 font-semibold'>{star}</span>
                                        <div className='h-1.5 flex-1 rounded-full bg-slate-800'>
                                            <div className='h-full rounded-full bg-blue-500' style={{ width: `${percent}%` }} />
                                        </div>
                                        <span className='w-8 text-right text-slate-500'>{percent}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={panel}>
                            <h3 className='font-bold'>Tags</h3>
                            <div className='mt-4 flex flex-wrap gap-2'>
                                {tags.map((tag) => (
                                    <span key={tag} className='rounded-md bg-slate-800 px-3 py-1.5 text-xs font-semibold'>{tag}</span>
                                ))}
                            </div>
                        </div>

                        <div className={panel}>
                            <h3 className='flex items-center gap-2 font-bold text-blue-500'>
                                <Info size={18} /> System Requirements
                            </h3>
                            <p className='mt-2 text-sm text-slate-400'>Requires a 64-bit processor and operating system. Recommended RTX 30-series for Ray Tracing.</p>
                        </div>
                    </aside>
                </div>
            </main>

            {/* Footer */}
            <footer className='mt-14 border-t border-slate-900'>
                <div className='mx-auto max-w-6xl px-4 py-10'>
                    <div className='grid grid-cols-2 gap-8 md:grid-cols-4'>
                        <div className='col-span-2 md:col-span-1'>
                            <Link to='/' className='flex items-center gap-2 font-bold'>
                                <span className='rounded bg-blue-500 p-1'><Gamepad2 size={18} /></span> GameList
                            </Link>
                            <p className='mt-4 text-sm text-slate-500'>The ultimate destination for game discovery and library management. Built for gamers, by gamers.</p>
                        </div>
                        {Object.entries(footer).map(([title, items]) => (
                            <div key={title}>
                                <h4 className='text-sm font-bold uppercase tracking-wider text-slate-400'>{title}</h4>
                                <ul className='mt-4 space-y-3 text-sm text-slate-500'>
                                    {items.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className='mt-8 flex items-center justify-between border-t border-slate-900 pt-6 text-xs text-slate-500'>
                        <p>© {new Date().getFullYear()} GameList. All rights reserved.</p>
                        <div className='flex gap-4'>
                            <Languages size={16} />
                            <Share2 size={16} />
                            <Globe size={16} />
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default GamesDetails;