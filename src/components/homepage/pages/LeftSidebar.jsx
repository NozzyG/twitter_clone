import twitterIcon from '../../../assets/twitter-logo-4 1.svg'
import img1 from '../../../assets/icons/icon1.svg'
import img2 from '../../../assets/icons/icon2.svg'
import img3 from '../../../assets/icons/icon3.svg'
import img4 from '../../../assets/icons/icon4.svg'
import img5 from '../../../assets/icons/icon5.svg'
import img6 from '../../../assets/icons/icon6.svg'
import img7 from '../../../assets/icons/icon7.svg'
import img8 from '../../../assets/icons/icon8.svg'
import theman from '../../../assets/theman.svg'
import dots from '../../../assets/dots.svg'

const LeftSidebar = () => {

    const links = [
        {
            id: 1,
            link: 'Home',
            img: img1
        },
        {
            id: 2,
            link: 'Explore',
            img: img2
        },
        {
            id: 3,
            link: 'Notifications',
            img: img3
        },
        {
            id: 4,
            link: 'Messages',
            img: img4
        },
        {
            id: 5,
            link: 'Bookmarks',
            img: img5
        },
        {
            id: 6,
            link: 'Lists',
            img: img6
        },
        {
            id: 7,
            link: 'Profile',
            img: img7
        },
        {
            id: 8,
            link: 'More',
            img: img8
        },
    ]

    return (
        <>
            <div className='flex flex-col gap-8 px-10 pt-10 border-r  border-r-[rgba(0,0,0,0.2)] '>

                <img src={twitterIcon} className='w-[40px] mb-5' alt="" />
                {
                    links.map((link) => (
                        <div className='flex items-center gap-6' key={link.id}>
                            <img src={link.img} alt="" />
                            <p className='text-[18px] font-semibold'>{link.link}</p>
                        </div>
                    ))
                }
                <button className='bg-[#1D9BF0] text-white py-4 cursor-pointer rounded-full'>Tweet</button>

                <div className='flex items-center py-32 gap-10'>
                    <div className='flex gap-2'>
                        <img src={theman} alt="" />
                        <div>
                            <p>Bobur</p>
                            <p>@bobur_mavlonov</p>
                        </div>
                    </div>

                    <img src={dots} alt="" />
                </div>
            </div>
        </>
    )
}

export default LeftSidebar

