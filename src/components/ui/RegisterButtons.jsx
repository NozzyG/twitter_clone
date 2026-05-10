import { Link } from 'react-router-dom'


const RegisterButtons = ({ title, icon, to }) => {


    const content = (
        <>
            {icon && <img src={icon} alt="" />}
            {title}
        </>
    )

    const className = 'flex items-center gap-2 cursor-pointer border border-[#E4EAED] w-[403px] justify-center h-[62px] rounded-full'

    if (to) {
        return (
            <Link to={to} className={className}>
                {content}
            </Link>
        )
    }

    return (
        <button to={to} className={className}>{content}</button >
    )
}

export default RegisterButtons