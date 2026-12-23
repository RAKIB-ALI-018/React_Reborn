import React from 'react';

const Card = ({ product, setProduct }) => {
    return (
        <div className='grid grid-cols-3 gap-4 p-4'>

            {product.map((item) => (
                <div key={item.id} className='bg-gray-600 w-[30vw] h-[30vh] p-2 rounded-2xl'>
                    <h1 className='font-bold'>{item.title}</h1>
                    <h2 className='text-blue-600'>{item.description}</h2>
                    <h2>{item.category}</h2>
                    <h2>{item.price}</h2>
                </div>
            ))}

        </div >
    );
}

export default Card;
