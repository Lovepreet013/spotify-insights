import clsx from "clsx";
import { AudioLines, Heart, Home, LogOut } from "lucide-react";

const links = [
    {
        id : 0,
        name : "Overview",
        icon : Home
    },
    {
        id : 1,
        name : "Top Tracks",
        icon : AudioLines
    },
    {
        id : 2,
        name : "Top Artists",
        icon : Heart
    }
]

const Sidebar = ({currentTab, setCurrentTab, logOut}) => {

    const setCurrent = (id) => {
        setCurrentTab(id);
        console.log(id);
    };

    return(
        <div className="flex flex-col w-[220px] h-full bg-[#121212] border-r border-r-neutral-800 relative">
            <div className="sticky top-0">
            <header className="px-4 mt-6.5 flex items-center space-x-2 w-full">
                <div>
                    <img 
                        src="/icon.png" 
                        alt="spotify icon" 
                        width={30}
                        height={30}
                    />
                </div>
                <h1 className="text-xl font-bold">Insights</h1>
            </header>

            <ul className="mt-10 space-y-3 px-2">

                {links.map((link) => (
                    <li 
                        key={link.name} 
                        onClick={() => setCurrent(link.id)}
                        className={clsx(
                            "flex items-center font-semibold text-[17px] hover:bg-[#212020] py-3 px-2 rounded-xl cursor-pointer hover:text-[#ffffff] transition-all duration-100",
                            link.id == currentTab ? "bg-[#212020] text-[#fffff]" : ""
                        )}
                    >
                        <span className="mr-3">{<link.icon size={20}/>}</span>
                        {link.name}
                    </li>
                ))}

                <button 
                    className="px-2 flex items-center -bottom-70 absolute transition-all duration-100 cursor-pointer"
                    onClick={logOut}
                >
                    <span className="mr-3"><LogOut size={20}/></span>
                    Logout
                </button>
            </ul>
            </div>
        </div>
    )
}

export default Sidebar;