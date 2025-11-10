import { useEffect, useState } from 'react';
import Loading from './components/Loading';
import Tours from './components/Tours';

const url = 'https://www.course-api.com/react-tours-project';

function App() {
    const [tours, setTours] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);

    const fetchTours = async () => {
        try {
            const res = await fetch(url);
            if (!res.ok) {
                setIsError(true);
            }
            const data = await res.json();
            setTours(data);
            // console.log(data);
        } catch (err) {
            console.log('Error fetching tours', err);
        } finally {
            setIsLoading(false);
        }
    };
    useEffect(() => {
        fetchTours();
    }, []);

    const handleDelete = (id) => {
        const newTours = tours.filter((tour) => tour.id !== id);
        setTours(newTours);
    };

    return (
        <main>
            {isError && `Error fetching tours: ${isError}`}
            {!isLoading && tours.length === 0 && (
                <section>
                    <div className='title'>
                        <h2>No Tours Left</h2>
                        <div className='title-underline'></div>
                    </div>
                    <button
                        type='button'
                        onClick={() => fetchTours()}
                        className='btn'
                        style={{ display: 'block', margin: '2rem auto 0' }}
                    >
                        Refresh
                    </button>
                </section>
            )}
            {isLoading ? (
                <Loading isLoading={isLoading} />
            ) : (
                <Tours tours={tours} onDelete={handleDelete} />
            )}
        </main>
    );
}

export default App;
