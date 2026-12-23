import { CgProfile } from "react-icons/cg";
import { FaPhoneFlip } from "react-icons/fa6";
import { IoVideocam } from "react-icons/io5";
import { FaPlus } from "react-icons/fa6";
import { RiSendInsLine } from "react-icons/ri";
const Chatbox = () => {
  return (
    <div>
      {/* header chat */}
      <div className="w-[95%] mx-auto py-3 flex items-center justify-between gap-10">
        <div className="w-full flex items-center gap-2">
            <div className="w-12 aspect-square rounded-full relative flex items-center justify-center">
                <CgProfile className="text-5xl"/>
                <div className="bg-green-600 w-3 aspect-square rounded-full absolute top-0 right-0"></div>
            </div>
            <div className="flex flex-col gap-0">
                <h1 className="text-xl font-semibold">John Doe</h1>
                <p className="text-gray-400 text-sm">online</p>
            </div>
        </div>
        <div className="flex items-center gap-2">
            <button className="w-10 aspect-square rounded-full flex items-center justify-center">
                <FaPhoneFlip className="text-2xl"/>
            </button>
            <button className="w-10 aspect-square rounded-full flex items-center justify-center">
                <IoVideocam className="text-2xl"/>
            </button>
        </div>
      </div>
      {/* text view area  */}
        <div className="w-[95%] mx-auto h-[81vh] overflow-y-auto flex flex-col gap-5">
        </div>
      {/* typing area  */}
      <div className="w-[95%] mx-auto py-3 flex items-center justify-between gap-5">
        <FaPlus className="text-2xl"/>
        <input type="text" placeholder="Type a message..." className="w-full rounded-full px-5 py-2 bg-[#1F1C31] border border-[#5B8CDB] text-white focus:outline-none focus:ring-2 focus:ring-[#5B8CDB]" />
        <RiSendInsLine className="text-2xl"/>
      </div>
    </div>
  )
}

export default Chatbox
