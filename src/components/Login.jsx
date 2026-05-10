import { Link } from 'react-router-dom'
import twitterIcon from '../assets/twitter-logo-4 1.svg'
import Inputs from './ui/Inputs'
import Button from './ui/Button'

function Login() {

    const loginInps = ['Phone number, email address', 'Password']

    return (
        <>
            <div className='flex flex-col justify-center items-center h-screen gap-10'>
                <div className='flex flex-col itmes-center gap-8'>
                    <div className='flex flex-col justify-start gap-12'>
                        <img src={twitterIcon} className='w-[61px]' alt="" />
                        <p className='text-[42px] font-black tracking-wide'>Log in to Twitter</p>
                    </div>
                    {loginInps.map((item, index) => (
                        <Inputs key={index} placeholderName={item} />
                    ))}
                    <Button to='/homepage' name='Log in' />
                </div>
                <p className='cursor-pointer text-[#1DA1F2] font-normal text-[18px]'>
                    <Link to='/signup'>
                        Sign up to Twitter
                    </Link>
                </p>
            </div>
        </>
    )
}

export default Login