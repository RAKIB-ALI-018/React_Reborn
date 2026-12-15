import React from 'react';

const Card = ({ users, setUsers }) => {
    // like increment function
    const increaseLike = (id) => { //Important concept
        setUsers(users.map((user) =>
            user.id === id ? { ...user, likes: user.likes + 1 } : user
        ));
    }
    //followers increment function
    const increaseFollower = (id) => {
        setUsers(users.map((user) =>
            user.id == id ? { ...user, followers: user.followers + 1 } : user

        ));
    }

    return (
        <div className='p-4 flex flex-wrap gap-2 justify-center'>
            {users.map((user) => (
                <div key={user.id} className='h-[70vh] w-[30vw]  bg-zinc-700 rounded-2xl flex flex-col justify-center items-center'>
                    <img className='h-40 w-40 rounded-[50%] object-cover' src={user.image} alt="" />

                    <div className='flex flex-col justify-center items-center gap-0.5 mt-2.5 mb-2.5 text-center'>
                        <h1 className='text-4xl font-bold '>{user.name}</h1>
                        <h3>{user.handle}</h3>
                    </div>

                    <div className='flex flex-col justify-center items-center gap-0.5 mt-2.5 mb-2.5 text-center'>

                        <h2 className='text-2xl font-semibold'>{user.role}
                            <br />
                            {user.location}
                        </h2>
                        <p>{user.bio}</p>
                    </div>


                    <div className='flex flex-col justify-center items-center gap-0.5 mt-2.5 mb-2.5 text-center'>
                        <h2 className='font-extrabold text-2xl'>{user.followers} <span className='text-rose-500'>Followers</span> | {user.following} <span className='text-rose-500'>Following</span>
                            <br />
                            {user.likes} <span className='text-emerald-600'>Likes</span>
                        </h2>
                    </div>

                    <div className='flex justify-center items-center gap-3 mt-2.5 mb-2.5 text-center'>
                        <button
                            onClick={() => { //important concept
                                increaseLike(user.id);
                            }}
                            className='bg-cyan-600 px-3 py-1.5 rounded-2xl active:scale-90'>Like</button>
                        <button
                            onClick={() => { //important concept
                                increaseFollower(user.id);
                            }}
                            className='bg-cyan-600 px-3 py-1.5 rounded-2xl active:scale-90'>Follow</button>
                    </div>

                    <button className='bg-cyan-600 px-3 py-1.5 rounded-2xl active:scale-90'>View Profile</button>



                </div>

            ))}
        </div>

    );
}

export default Card;
