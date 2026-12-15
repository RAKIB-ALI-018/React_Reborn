import React from 'react';

const Card = ({ data }) => {
    console.log(data);

    return (

        <div className='container'>
            {data.map((hero) => (
                <div className="card" key={hero.id}>
                    <img src={hero.image} alt="" />
                    <h1>{hero.name}</h1>
                    <h2>{hero.realName}</h2>
                    <p>{hero.strength}</p>
                </div>
            ))}
        </div>

    );
}

export default Card;
