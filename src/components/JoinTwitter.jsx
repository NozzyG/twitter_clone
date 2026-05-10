import bg from '../assets/bg.svg'
import twitterIcon from '../assets/twitter-logo-4 1.svg'
import googleIcon from '../assets/google-icon 1.svg'
import appleIcon from '../assets/logo-apple 1.svg'
import RegisterButtons from './ui/RegisterButtons'
import { Link } from 'react-router-dom'


function JoinTwitter() {


    const registerBtns = [
        { id: 1, title: 'Sign up with Google', icon: googleIcon },
        { id: 2, title: 'Sign up with Apple', icon: appleIcon },
        { id: 3, title: 'Sign up with phone or email', to: '/signup' },
    ]

    return (
        <>
            <div className='flex gap-16 pr-10 items-center h-screen'>
                <img className='w-[730px] h-full object-cover' src={bg} alt="" />

                <div>
                    <img src={twitterIcon} className='w-[50px] mb-10' alt="" />
                    <p className='font-black text-[74px] mb-5'>Happening now</p>
                    <div>
                        <p className='font-black text-[36px]'>Join Twitter today</p>
                        <div className='flex flex-col gap-3 my-3'>

                            {
                                registerBtns.map((btn) => (
                                    <RegisterButtons to={btn.to} key={btn.id} title={btn.title} icon={btn.icon} />
                                ))
                            }
                        </div>

                        <div className='flex flex-col gap-4 mt-10'>
                            <p className='w-full max-w-[473px]'>By singing up you agree to the <span className='cursor-pointer text-[#1DA1F2]'>Terms of Service</span> and <span className='cursor-pointer text-[#1DA1F2]'>Privacy Policy</span>, including <span className='cursor-pointer text-[#1DA1F2]'>Cookie Use</span>.</p>
                            <p>Already have an account? <span className='cursor-pointer text-[#1DA1F2]'>
                                <Link to='/login'>
                                    Log in
                                </Link>
                            </span></p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default JoinTwitter