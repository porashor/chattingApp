import Topheader from "../components/Topheader"
const Notification = () => {
  const notifications = [
    {
      id: 1,
      sender: "John Doe",
      message: "You have a new friend request from John Doe.",
      timestamp: "2023-07-15 10:30 AM",
      profilePic: "/profile1.png",
    },
    {
      id: 2,
      sender: "Jane Smith",
      message: "Jane Smith liked your post.",
      timestamp: "2023-07-15 11:15 AM",
      profilePic: "/profile2.png",
    },
    {
      id: 3,
      sender: "Alice Johnson",
      message: "Alice Johnson commented on your photo.",
      timestamp: "2023-07-15 12:45 PM",
      profilePic: "/profile3.png",
    },
    {
      id: 4,
      sender: "Bob Brown",
      message: "Bob Brown sent you a message.",
      timestamp: "2023-07-15 01:30 PM",
      profilePic: "/profile4.png",
    },
    {
      id: 5,
      sender: "Charlie Davis",
      message: "Charlie Davis mentioned you in a comment.",
      timestamp: "2023-07-15 02:15 PM",
      profilePic: "/profile5.png",
    }
  ]
  return (
    <div>
      {/* top header area  */}
      <Topheader>Notification</Topheader>
      {/* notification area */}
      <div className="w-full flex gap-5 justify-center flex-col items-center mt-10 mb-5">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <div key={notification.id} className="w-[95%] flex items-center justify-start gap-5 px-5 py-3 rounded-lg border border-[#3d6cb671] bg-[#3d6cb671]">
              <img src={notification.profilePic} alt={notification.sender} className="w-12 h-12 rounded-full" />
              <div className="flex flex-col"> 
                <h3 className="text-white text-xl">{notification.sender}</h3>
                <p className="text-sm text-gray-400 line-clamp-1">{notification.message}...</p>
                <span className="text-gray-500 text-[10px]">{notification.timestamp}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="w-full flex flex-col items-center justify-center gap-5 mt-10 mb-5">
            <h1 className="text-2xl font-semibold">No Notifications</h1>
          </div>
        )}
      </div>
    </div>
  )
}

export default Notification
