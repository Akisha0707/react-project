import clsx from "clsx"
import '/src/components/Button.css'

export default function Button({ variant, children, primary, secondary }) {
    return <button className={clsx('button', variant, { primary, secondary })}>{children}</button>
};