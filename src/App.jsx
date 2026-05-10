import { Route, Routes } from "react-router-dom"
import JoinTwitter from "./components/JoinTwitter"
import Login from './components/Login';
import SignUp from "./components/SignUp";
import HomePage from './components/homepage/HomePage';

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<JoinTwitter />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/homepage" element={<HomePage />} />
      </Routes>
    </>
  )
}

export default App