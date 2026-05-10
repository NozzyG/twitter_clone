import bg from '../../../assets/feed/bg2.svg'
import theman2 from '../../../assets/feed/theman2.svg'
import location from '../../../assets/feed/loaction.svg'
import link from '../../../assets/feed/link.svg'
import baloon from '../../../assets/feed/baloon.svg'
import calendar from '../../../assets/feed/calendar.svg'
import comment from '../../../assets/feed/comment.svg'
import repost from '../../../assets/feed/repost.svg'
import like from '../../../assets/feed/like.svg'
import share from '../../../assets/feed/share.svg'
import chart from '../../../assets/feed/chart.svg'
import arrow from '../../../assets/feed/arrow.svg'
import theman from '../../../assets/theman.svg'
import finaltheman from '../../../assets/feed/finaltheman.svg'
import Tweet from './tweet/Tweet';


const Feed = () => {

    const links = [
        {
            id: 1,
            img: location,
            title: 'Mashag’daman'
        },
        {
            id: 2,
            img: link,
            title: 't.me/boburjon_mavlonov',
        },
        {
            id: 3,
            img: baloon,
            title: 'Born November 24, 2000'
        },
        {
            id: 4,
            img: calendar,
            title: 'Joined May 2020'
        },
    ]


    const comments = [
        {
            id: 1,
            img: theman,
            name: 'Bobur',
            username: '@bobur_mavlonov · Apr 1',
            text: ["4-kursni tugatgunimcha kamida bitta biznesim bo'lishini, uylanish uchun moddiy jihatdan to'la-to'kis tayyor bo'lishni, sog'lik va jismoniy holatni normallashtirishni reja qildim"],
            actions: [
                {
                    id: 1,
                    img: comment,
                    count: '10'
                },
                {
                    id: 2,
                    img: repost,
                    count: '1'
                },
                {
                    id: 3,
                    img: like,
                    count: '8'
                },
                {
                    id: 4,
                    img: share,
                },
                {
                    id: 5,
                    img: chart,
                },
            ]
        },

        {
            id: 2,
            img: theman,
            name: 'Bobur',
            username: '@bobur_mavlonov · Apr 1',
            text: [
                "Bizda shunaqa bir illat bor: gap bo'lsa bo'ldi, nima deyayotganimizga qarab ham o'tirmaymiz.",

                "Bitta biznes trener noto'g'ri gapirib qo'ysa, hamma biznes trenerlar yomonga chiqadi.",

                "Gap faqat biznes trenerlar haqida emas."
            ],
            actions: [
                {
                    id: 1,
                    img: comment,
                    text: '10'
                },
                {
                    id: 2,
                    img: repost,
                    count: '5',
                    color: 'text-[#0CB245]'
                },
                {
                    id: 3,
                    img: like,
                    count: '9',
                    color: 'text-[#EF1C5C]'
                },
                {
                    id: 4,
                    img: share,
                },
                {
                    id: 5,
                    img: chart,
                },
            ]
        },

        {
            id: 3,
            img: theman,
            name: 'Bobur',
            username: '@bobur_mavlonov · Apr 1',
            text: ["A bo'pti maskamasman"],
            img2: finaltheman,
            actions: [
                {
                    id: 1,
                    img: comment,
                    count: '10'
                },
                {
                    id: 2,
                    img: repost,
                    count: '1'
                },
                {
                    id: 3,
                    img: like,
                    count: '8'
                },
                {
                    id: 4,
                    img: share,
                },
                {
                    id: 5,
                    img: chart,
                },
            ]
        },
    ]

    return (
        <>
            <header className=''>
                <div className='flex gap-7 items-center px-8 py-4'>
                    <img src={arrow} alt="" />
                    <div>
                        <p className='text-[20px] font-bold'>Bobur</p>
                        <p className='font-normal'>1,070 Tweets</p>
                    </div>
                </div>

                <div>
                    <img src={bg} alt="" />
                    <div className='flex justify-between'>
                        <img src={theman2} className='-mt-20 ml-10' alt="" />
                        <button className='border border-[#C4C4C4] rounded-full py-2 px-3 mr-4 h-fit mt-5 cursor-pointer'>Edit profile</button>
                    </div>
                </div>

                <div className=''>
                    <div className='pl-8 flex flex-col gap-5'>
                        <div>
                            <p className='text-[20px] font-bold'>Bobur</p>
                            <p>@bobur_mavlonov</p>
                        </div>

                        <p>UX&UI designer at <span className='text-[#1DA1F2]'>@abutechuz</span></p>

                        <div className='flex gap-8'>
                            {
                                links.map((link) => (
                                    <div className='flex items-center gap-2' key={link.id}>
                                        <img src={link.img} alt="" />
                                        <p className={`cursor-pointer font-normal text-sm ${link.id === 2 ? 'text-[#1da1f2]' : ''}`}>{link.title}</p>
                                    </div>
                                ))
                            }
                        </div>
                        <div className='flex gap-8'>
                            <p> <span className='font-bold'> 67 </span>Following</p>
                            <p> <span className='font-bold'> 47 </span>Followers</p>
                        </div>
                    </div>

                    <div className='flex justify-around gap-16 text-[18px] pt-5 font-normal cursor-pointer border-b pt-12'>
                        <p className='font-bold border-b-4 border-b-blue-400 pb-3'>Tweets</p>
                        <p>Tweets & replies</p>
                        <p>Media</p>
                        <p>Likes</p>
                    </div>


                    {
                        comments.map((tweet, index) => (
                            <Tweet
                                key={tweet.id}
                                tweet={tweet}
                                pinned={index === 0}
                            />
                        ))
                    }
                </div>
            </header>
        </>
    )
}

export default Feed