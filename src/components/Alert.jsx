import '/src/components/Alert.css';
import clsx from 'clsx';
import { AiFillCaretRight } from "react-icons/ai";

export const Alert = ({ variant, outlined, elevated, children }) => {
    return (
        <p className={clsx(
            'alert',
            variant, {
            'is-outlined': outlined,
            'is-elevated': elevated,
        })}
        >
            <AiFillCaretRight className='my-icon' size='20px'/> {children}
        </p>
    );
}
