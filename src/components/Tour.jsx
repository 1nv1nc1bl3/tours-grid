import React, { useState } from 'react';

const Tour = ({ id, name, info, image, price, onDelete }) => {
    const [showFullDesc, setShowFullDesc] = useState(false);

    // let newDesc = info;

    // if (!showFullDesc) {
    //     newDesc = newDesc.substring(0, 200) + '...';
    // }

    const buttonStyle = {
        cursor: 'pointer',
        margin: '0',
        display: 'inline-block',
        marginLeft: '10px',
    };

    return (
        <article className='single-tour'>
            <img className='img' src={image} alt={name} />
            <span className='tour-price'>{price} €</span>
            <div className='tour-info'>
                <h5>{name}</h5>

                <p>
                    {showFullDesc ? info : `${info.substring(0, 200)}...`}
                    <button
                        type='button'
                        onClick={() =>
                            setShowFullDesc((prevState) => !prevState)
                        }
                        className='info-btn'
                        style={buttonStyle}
                    >
                        {!showFullDesc ? 'read more' : 'read less'}
                    </button>
                </p>

                <button
                    type='button'
                    onClick={() => onDelete(id)}
                    className='btn btn-block delete-btn'
                >
                    Not interested
                </button>
            </div>
        </article>
    );
};

export default Tour;
