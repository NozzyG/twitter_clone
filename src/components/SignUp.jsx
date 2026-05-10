import twitterIcon from '../assets/twitter-logo-4 1.svg'
import Inputs from './ui/Inputs'
import Button from './ui/Button'

function SignUp() {

    const signupInps = ['Name', 'Phone number', 'Email', 'Date of birth']

    return (
        <>
            <div className='flex flex-col justify-center items-center h-screen gap-10'>
                <div className='flex flex-col itmes-center gap-8'>
                    <div className='flex flex-col justify-start gap-12'>
                        <img src={twitterIcon} className='w-[40px] m-auto' alt="" />
                        <p className='text-[30px] font-black tracking-wide'>Create an account</p>
                    </div>
                    {
                        signupInps.map((item, index) => (
                            <Inputs key={index} placeholderName={item} />
                        ))
                    }
                    <Button to='/homepage' name='Next' variant='white' />
                </div>
            </div>
        </>
    )
}

export default SignUp