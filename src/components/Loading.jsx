import { ClipLoader } from 'react-spinners';

const Loading = ({ isloading }) => {
    const override = {
        display: 'block',
        margin: '0 auto',
    };
    return (
        <div>
            <ClipLoader
                isloading={isloading}
                cssOverride={override}
                size={150}
            />
        </div>
    );
};

export default Loading;
