import { IoMdNotificationsOutline } from "react-icons/io";
import { FiMessageCircle } from "react-icons/fi";
import { IoHomeOutline } from "react-icons/io5";
import { CiBookmarkPlus } from "react-icons/ci";

const Foother = () => {
  return (
    <div className="w-full h-12 bg-[#1F1C31] flex items-center justify-center gap-5 text-white text-sm absolute bottom-0 right-0 left-0 backdrop-blur-md border-t border-[#5B8CDB]">
      <div className="w-[90%] mx-auto flex gap-4 items-center justify-between">
        <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-[#5B8CDB] transition-all duration-300">
          <IoHomeOutline className="text-2xl" />
        </button>
        <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-[#5B8CDB] transition-all duration-300">
          <FiMessageCircle className="text-2xl" />
        </button>
        <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-[#5B8CDB] transition-all duration-300">
          <IoMdNotificationsOutline className="text-2xl" />
        </button>
        <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-[#5B8CDB] transition-all duration-300">
          <CiBookmarkPlus className="text-2xl" />
        </button>
      </div>
    </div>
  )
}

export default Foother
