import React from 'react';
import Tour from './Tour';

const Tours = ({ tours, onDelete }) => {
    return (
        <section>
            <div className='title'>
                <h2>Our Tours</h2>
                <div className='title-underline'></div>
            </div>
            <div className='tours'>
                {tours.map((tour) => {
                    const { id, name, info, image, price } = tour;
                    return (
                        <Tour
                            key={id}
                            id={id}
                            name={name}
                            info={info}
                            image={image}
                            price={price}
                            onDelete={onDelete}
                        />
                    );
                })}
            </div>
        </section>
    );
};

export default Tours;
