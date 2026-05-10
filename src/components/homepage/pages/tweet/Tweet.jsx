import dots from '../../../../assets/dots.svg'

const Tweet = ({ tweet, pinned }) => {
    return (
        <div className='border-b border-b-[#E6E6E6] pb-10'>

            {pinned && (
                <div className='flex gap-2 pl-[69px] pt-6'>
                    <p className='text-[#536471] font-semibold'>
                        📌 Pinned Tweet
                    </p>
                </div>
            )}

            <div className='flex gap-3 pl-5 pt-3'>
                <div>
                    <img src={tweet.img} alt="" />
                </div>

                <div className='flex-1'>
                    <div className='flex justify-between pr-5'>
                        <div className='flex gap-2'>
                            <p className='text-[20px] font-bold'>
                                {tweet.name}
                            </p>

                            <p>{tweet.username}</p>
                        </div>

                        <img src={dots} alt="" />
                    </div>

                    <div className='mt-3 flex flex-col gap-5'>
                        {
                            tweet.text.map((paragraph, index) => (
                                <p
                                    key={index}
                                    className='max-w-[660px] text-[#0F1419]'
                                >
                                    {paragraph}
                                </p>
                            ))
                        }
                    </div>

                    <div className='mt-5'>
                        <img src={tweet.img2} alt="" />
                    </div>
                </div>
            </div>

            <div className='mt-6 flex justify-around'>
                {
                    tweet.actions.map((action) => (
                        <div
                            key={action.id}
                            className={`flex gap-2 items-center ${action.color}`}
                        >
                            <img src={action.img} className={`${action.color}`} alt="" />

                            {
                                action.count && (
                                    <p>{action.count}</p>
                                )
                            }
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Tweet