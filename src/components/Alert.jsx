import '/src/components/Alert.css';
import clsx from 'clsx';
import { FaBabyCarriage } from "react-icons/fa";

export const Alert = ({ variant, outlined, elevated, children }) => {
    return (
        <p className={clsx(
            'alert',
            variant, {
            'is-outlined': outlined,
            'is-elevated': elevated,
        })}
        >
            <FaBabyCarriage/>
            {children}
        </p>
    );
}
