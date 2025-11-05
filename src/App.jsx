import './App.css'

import ChatBox from "./Components/ChatBox";
import { TypeAnimation } from 'react-type-animation';

export default function App() {
  return (
    // <div className="min-h-screen bg-gradient-to-r from-[#ffe259]  to-[#ffa751]  p-6 flex items-start">
       <div className="min-h-screen bg-gradient-to-r from-[#AA076B]  to-[#61045F]  p-6 flex items-start">
      <div className="mx-auto w-full max-w-6xl">
         <h1
      className="text-5xl font-bold mb-4 text-white text-center"
    >
     Chatbox
    </h1>
        <ChatBox />
      </div>
    </div>  
  );
}

