import Feed from "./pages/Feed"
import LeftSidebar from "./pages/LeftSidebar"
import RightSidebar from "./pages/RightSidebar"

const HomePage = () => {
    return (
        <>
            <div className="flex items-start">
                <LeftSidebar />
                <Feed />
                <RightSidebar />
            </div>
        </>
    )
}

export default HomePage