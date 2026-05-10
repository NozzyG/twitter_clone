import { Link } from 'react-router-dom'

const Button = ({ name, to }) => {
    return (
        <Link to={to} className='bg-[#1DA1F2] text-[18px] cursor-pointer text-white text-center font-semibold rounded-full py-7'>{name}</Link>
    )
}

export default Button