import bgImg from "/home.png"
import mainlogo from "/logo.png"
import { FaGoogle, FaFacebookF, FaXTwitter } from 'react-icons/fa6';

const Defaults = () => {
  return (
    <div className="relative">
      <div className="w-full min-h-screen bg-[#0000008f] absolute inset-0 z-[-1]"></div>
      {/* for mobiles */}
      <div className={`w-full min-h-screen text-white bg-no-repeat bg-center bg-cover flex items-center justify-center z-100`} style={{backgroundImage: `url(${bgImg})`}}>
        <div className="w-[90%] h-200">
          {/* logo area */}
          <div className="mt-30 flex flex-col items-center justify-center gap-5 w-fit">
            <img src={mainlogo} alt="logo" className="h-40" />
            <h1 className="text-3xl text-center">
              Quick debate to settle: morning person or night owl?
            </h1>
          </div>
          {/* buttons area */}
          <div className="mt-10 flex items-center justify-center gap-5 text-2xl font-semibold">
            <button className="uppercase bg-[#1A1A1A] px-10 py-3 rounded-lg hover:bg-[#2C2C2C] transition-all duration-300">
              Log in
            </button>
            <button className="uppercase bg-[#1A1A1A] px-10 py-3 rounded-lg hover:bg-[#2C2C2C] transition-all duration-300">
              Sign Up
            </button>
          </div>
          {/* social login */}
          <div className="mt-10 flex items-center justify-center gap-5 text-2xl font-semibold">
            <a href="#" className="w-12 aspect-square rounded-full flex items-center justify-center bg-[#1F1C31] hover:bg-[#2C2C2C] transition-all duration-300 border border-[#5B8CDB]">
              <FaGoogle className="inline-block text-[#5B8CDB]" />
            </a>
            <a href="#" className="w-12 aspect-square rounded-full flex items-center justify-center bg-[#1F1C31] hover:bg-[#2C2C2C] transition-all duration-300 border border-[#5B8CDB]">
              <FaFacebookF className="inline-block text-[#5B8CDB]" />
            </a>
            <a href="#" className="w-12 aspect-square rounded-full flex items-center justify-center bg-[#1F1C31] hover:bg-[#2C2C2C] transition-all duration-300 border border-[#5B8CDB]">
              <FaXTwitter className="inline-block text-[#5B8CDB]" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Defaults
