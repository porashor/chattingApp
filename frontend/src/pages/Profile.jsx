import bgImg from "/profile.png"
import { RiMenu2Fill } from "react-icons/ri";
import { CiEdit } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
import Topheader from "../components/Topheader"
const Profile = () => {
    const friends = [
        {
            name: "John Doe",
            status: "Online",
            profilePic: "/profile1.png",
        },
        {
            name: "Jane Smith",
            status: "Offline",
            profilePic: "/profile2.png",
        },
        {
            name: "Alice Johnson",
            status: "Online",
            profilePic: "/profile3.png",
        },
        {
            name: "Bob Brown",
            status: "Offline",
            profilePic: "/profile4.png",
        },
        {
            name: "Charlie Davis",
            status: "Online",
            profilePic: "/profile5.png",
        },
        {
            name: "Eve Wilson",
            status: "Offline",
            profilePic: "/profile6.png",
        },
        {
            name: "Eve Wilson",
            status: "Offline",
            profilePic: "/profile6.png",
        },
        {
            name: "Eve Wilson",
            status: "Offline",
            profilePic: "/profile6.png",
        }
    ]
  return (
    <div>
        {/* mobile view */}
      <div style={{backgroundImage: `url(${bgImg})`}} className="w-full min-h-screen text-white bg-no-repeat bg-center bg-cover ">
        {/* nav area  */}
        <Topheader>Profile</Topheader>
        {/* profile area */}
        <div className="w-full flex flex-col items-center justify-center gap-5 mt-10 mb-5">
            <div className="w-32 h-32 rounded-full bg-[#1F1C31] border border-[#5B8CDB] flex items-center justify-center">
                <CgProfile className="inline-block text-[120px] text-[#5B8CDB]" />
            </div>
            <h1 className="text-2xl font-semibold">John Doe</h1>
            <p className="text-sm text-gray-400">Bio: Lorem ipsum dolor sit amet.</p>
        </div>
        <hr/>
        {/* friends area */}
        <h1 className="text-2xl font-semibold">Friends</h1>
        <div className="w-full flex flex-col overflow-hidden items-center justify-center gap-5 mt-10 mb-5">
            <div className="w-full h-dvh max-h-[420px] overflow-y-auto mx-auto flex flex-col items-center justify-start gap-5 py-5">
                {friends.map((friend, index) => (
                    <div key={index} className="w-[90%] shrink-0 flex items-center justify-between bg-[#1F1C31] p-3 rounded-lg border border-[#5B8CDB]">
                        <div className="flex items-center gap-3">
                            <img src={friend.profilePic} alt={friend.name} className="w-12 h-12 rounded-full" />
                            <div>
                                <h2 className="text-lg font-semibold">{friend.name}</h2>
                                <p className={`text-sm ${friend.status === "Online" ? "text-green-500" : "text-gray-400"}`}>{friend.status}</p>
                            </div>
                        </div>
                        <button className="bg-[#5B8CDB] px-4 py-2 rounded-lg hover:bg-[#4A7AC7] transition-all duration-300">Message</button>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
