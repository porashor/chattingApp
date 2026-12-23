import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Defaults from "./pages/Defaults"
import Profile from "./pages/Profile"
import Foother from './components/Foother'
import Notification from './pages/Notification'
import Chatbox from './pages/Chatbox'
import bgImg from "/profile.png"
const App = () => {
  return (
    <div className="w-full min-h-screen text-white bg-no-repeat bg-center bg-cover" style={{backgroundImage: `url(${bgImg})`}}>
      <Router>
      <Routes>
        <Route path="/" element={<Defaults/>} />
        <Route path="/about" element={<h1>About Page</h1>} />
        <Route path="/profile" element={<Profile/>} />
        <Route path="/notification" element={<Notification/>} />
        <Route path="/chat" element={<Chatbox/>} />
      </Routes>
      <Foother/>
      </Router>
    </div>
  )
}

export default App
