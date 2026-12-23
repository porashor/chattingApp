import { IoArrowBack } from "react-icons/io5";
import { RiMenu2Fill } from "react-icons/ri";
import { CiEdit } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";

const Topheader = ({children}) => {
  console.log(children.toLowerCase())
  return (
<div className="w-full h-20 flex items-center justify-between px-5">
  <a href="#" className="w-12 aspect-square rounded-full flex items-center justify-center bg-[#1F1C31] hover:bg-[#2C2C2C] transition-all duration-300 border border-[#5B8CDB]">
    {children.toLowerCase() === "profile" ? <CgProfile className="inline-block text-2xl" /> : <IoArrowBack className="inline-block text-2xl" />}</a>
  
  <h1 className="text-2xl font-semibold">{children}</h1>
  <a href="#" className="w-12 aspect-square rounded-full flex items-center justify-center bg-[#1F1C31] hover:bg-[#2C2C2C] transition-all duration-300 border border-[#5B8CDB]">
    {children.toLowerCase() === "profile" ? <CiEdit className="inline-block text-2xl" /> : <RiMenu2Fill className="inline-block text-2xl" />}
  </a>
</div>
  )
}

export default Topheader
