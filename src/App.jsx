import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [userName, setUserName] = useState("");
  const [showNamePopup, setShowNamePopup] = useState(true);
  const [inputName, setInputName] = useState("");

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  // Format timestamps for HH:MM for messages
  function formatTime(ts){
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, '0')
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  // Submit time to get started, open the chat window and initialize message
  function handleNameSubmit(e){
    e.preventDefault();
    const trimmed = inputName.trim();
    if(!trimmed) return;

    setUserName(trimmed)
    setShowNamePopup(false)
  }

  // send message function
  function sendMessage(){
    const t = text.trim();
    if(!t) return;

    //user message
    const msg = {
      id: Date.now(),
      sender: userName,
      text: t,
      ts: Date.now(),
    };
    setMessages((m => [...m, msg]))

    setText('')
  }
  //Handle enter key to send message
function handleKeyDown(e){
  if(e.key === 'Enter' && !e.shiftKey){
    e.preventDefault();
    sendMessage();
  }
}

  return (

  <div className="main-h-screen flex items-center justify-center bg-zinc-100 p-4 font-inter">
   {/* Enter your name to start chatting */}
   {showNamePopup && (
    <div className="fixed inset-0 flex items-center justify-center z-40">

    </div>
   )}
  </div>

  )
  
} // function end idiot

export default App;
