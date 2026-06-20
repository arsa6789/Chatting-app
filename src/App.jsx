import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [userName, setUserName] = useState("");
  const [showNamePopup, setShowNamePopup] = useState(true);
  const [inputName, setInputName] = useState("");

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // Format timestamps for HH:MM for messages
  function formatTime(ts) {
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  // Submit time to get started, open the chat window and initialize message
  function handleNameSubmit(e) {
    e.preventDefault();
    const trimmed = inputName.trim();
    if (!trimmed) return;

    setUserName(trimmed);
    setShowNamePopup(false);
  }

  // send message function
  function sendMessage() {
    const t = text.trim();
    if (!t) return;

    //user message
    const msg = {
      id: Date.now(),
      sender: userName,
      text: t,
      ts: Date.now(),
    };
    setMessages((m) => [...m, msg]);

    setText("");
  }
  //Handle enter key to send message
  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="main-h-screen flex items-center justify-center bg-zinc-100 p-4 font-inter">
      {/* Enter your name to start chatting */}
      {showNamePopup && (
        <div className="fixed inset-0 flex items-center justify-center z-40">
          <div className="bg-white rounded-xl shadow-lg max-w-md p-6">
            <h1 className="text-xl font-semibold text-black">
              Enter your name
            </h1>
            <p className="text-sm text-grey-500 mt-1">
              Enter your name to start chatting. This will be used to identify
            </p>
            <form onSubmit={handleNameSubmit} className="mt-4">
              <input
                autoFocus
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                className="w-full border border-gray-200 rounded-md px-3 py-2 outline-green-500 placeholder-gray-400"
                placeholder="Your Name (e.g. Ibrahim)"
              />
              <button
                type="submit"
                className="block ml-auto mt-3 px-4 py-1.5 rounded-full bg-green-500 text-white font-medium cursor-pointer"
              >
                Continue
              </button>
            </form>
          </div>
        </div>
      )}
      {/* Chat window */}
      {!showNamePopup && (
        <div className="w-full max-w-2xl h-[90vh] bg-white rounded-xl shaow-md flex flex-col overflow-hidden ">
          {/* Chat header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200">
            <div className="h-10 w-10 rounded-full bg-[#075E54] flex items-center justify-center text-white font-semibold">
              R
            </div>
            <div className="flex-1"> 
              <div className="text-sm font-medium text-[#303030]">
                Realtime group chat
              </div>
              <div className="text-xs text-gray-500">Someone is typing...</div>
            </div>
            <div className="font-medium text-gray-500">
              Sign in as('')
              <span className="font-medium text-[#303030] capitalize">
                {userName}
              </span>
            </div>
          </div>

          {/* Chat message list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-zinc-180 flex flex-col"></div>
          
        </div>
      )}
    </div>
  );
} // function end idiot

export default App;
