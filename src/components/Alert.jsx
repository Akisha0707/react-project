import '/src/components/Alert.css';

export const Alert = ({ children }) => {
    return (
        <p className='alert'>
            {children}
        </p>
    );
}
