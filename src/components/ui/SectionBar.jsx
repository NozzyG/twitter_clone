function SectionBar({ text, children, icon }) {
    return (
        <>
            <div className='bg-[#F7F9F9] rounded-lg p-4'>
                <div className="flex justify-between items-center pb-3">
                    <p className="font-bold text-[20px]">{text}</p>

                    {icon && <img src={icon} alt="" />}
                </div>

                <div>{children}</div>

                <p className="text-blue-400 pt-4 cursor-pointer">Show more</p>
            </div>
        </>
    )
}

export default SectionBar