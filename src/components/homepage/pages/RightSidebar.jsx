import group from '../../../assets/group.svg'
import search from '../../../assets/search.svg'
import mushtariy from '../../../assets/mushtariy.svg'
import mrshukhrat from '../../../assets/mrshukhrat.svg'
import dots from '../../../assets/dots.svg'
import SectionBar from '../../ui/SectionBar'
import settings from '../../../assets/settings.svg'

const RightSidebar = () => {

    const accs = [
        {
            id: 1,
            img: mushtariy,
            name: 'Mushtariy',
            username: '@Mushtar565266',
            btn: 'Follow'
        },
        {
            id: 2,
            img: mrshukhrat,
            name: 'Shuhratbek',
            username: '@mrshukhrat',
            btn: 'Follow'
        }
    ]

    const trends = [
        {
            id: 1,
            txt1: 'Trending in Germany',
            txt2: 'Revolution',
            txt3: '50.4K Tweets',
            img: dots
        },
        {
            id: 2,
            txt1: 'Trending in Germany',
            txt2: 'Revolution',
            txt3: '50.4K Tweets',
            img: dots
        },
        {
            id: 3,
            txt1: 'Trending in Germany',
            txt2: 'Revolution',
            txt3: '50.4K Tweets',
            img: dots
        },
    ]

    return (
        <>
            <div className='pl-3 pr-8 flex flex-col gap-10 pt-5  border-l border-l-[#C4C4C4]'>
                <div className='flex flex-col gap-4'>
                    <div className='relative flex items-center'>
                        <img src={search} className='absolute left-5' alt="" />
                        <input type="text" placeholder='Search Twitter' className='pl-12 bg-[#EFF3F4] rounded-full px-4 py-3' />
                    </div>
                    <img src={group} alt="" />
                </div>

                <SectionBar text="You might like">
                    <div className='flex flex-col gap-5'>
                        {
                            accs.map((acc) => (
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <img src={acc.img} />

                                        <div>
                                            <p>{acc.name}</p>
                                            <p>{acc.username}</p>
                                        </div>
                                    </div>

                                    <button className='bg-black rounded-full text-white font-bold py-2 px-3 text-sm cursor-pointer'>{acc.btn}</button>
                                </div>
                            ))
                        }
                    </div>
                </SectionBar>

                <SectionBar text="Trends for you" icon={settings}>
                    <div>
                        {
                            trends.map((trend) => (
                                <div className='flex justify-between py-2'>
                                    <div>
                                        <p className='font-normal text-sm'>{trend.txt1}</p>
                                        <p className='font-bold'>{trend.txt2}</p>
                                        <p className='font-normal text-sm'>{trend.txt3}</p>
                                    </div>
                                    <img className='cursor-pointer' src={trend.img} alt="" />
                                </div>
                            ))
                        }
                    </div>
                </SectionBar>
            </div>
        </>
    )
}

export default RightSidebar