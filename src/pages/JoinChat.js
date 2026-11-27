// import React, { useState, useRef, useEffect } from "react";
// import "../styles/joinChat.css";

// const JoinChat = () => {
//   const [joinedRoom, setJoinedRoom] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [searchTerm, setSearchTerm] = useState("");
//   const messageInputRef = useRef(null);

//   const rooms = [
//     { name: "Global English", users: 18, emoji: "🌐" },
//     { name: "Spanish Hangout", users: 10, emoji: "🇪🇸" },
//     { name: "Hindi Corner", users: 14, emoji: "🌏" },
//   ];

//   // Focus message input when room is joined
//   useEffect(() => {
//     if (joinedRoom && messageInputRef.current) {
//       messageInputRef.current.focus();
//     }
//   }, [joinedRoom]);

//   const handleSend = () => {
//     if (!input.trim()) return;

//     const userMessage = { sender: "user", text: input.trim() };
//     setMessages((msgs) => [...msgs, userMessage]);
//     setInput("");

//     // Simulate AI response (replace with real API call)
//     setTimeout(() => {
//       const aiMessage = {
//         sender: "ai",
//         text: `AI Reply to: "${userMessage.text}"`,
//       };
//       setMessages((msgs) => [...msgs, aiMessage]);
//     }, 1000);
//   };

//   // Filter rooms by name or emoji
//   const filteredRooms = rooms.filter(({ name, emoji }) => {
//     const term = searchTerm.toLowerCase();
//     return (
//       name.toLowerCase().includes(term) ||
//       emoji.toLowerCase().includes(term)
//     );
//   });

//   if (joinedRoom) {
//     return (
//       <div className="page-container chat-room">
//         <h1 className="page-title">Chat Room: {joinedRoom}</h1>

//         <div className="chat-window">
//           {messages.map((msg, i) => (
//             <div
//               key={i}
//               className={`chat-message ${msg.sender === "user" ? "user" : "ai"}`}
//               aria-label={`${msg.sender === "user" ? "You" : "AI"} said: ${msg.text}`}
//             >
//               {msg.text}
//             </div>
//           ))}
//         </div>

//         <div className="chat-input-container">
//           <input
//             ref={messageInputRef}
//             type="text"
//             placeholder="Type your message..."
//             className="chat-message-input"
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleSend()}
//             aria-label="Message input"
//           />
//           <button className="btn-primary" onClick={handleSend} aria-label="Send message">
//             Send
//           </button>
//           <button
//             className="leave-room-btn"
//             onClick={() => {
//               setJoinedRoom(null);
//               setMessages([]);
//               setInput("");
//             }}
//             aria-label="Leave chat room"
//           >
//             Leave Room
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="page-container">
//       <h1 className="page-title">Join Chat</h1>
//       <p>Browse and join public chat rooms or start your own.</p>

//       <section className="chat-room-section">
//         <input
//           type="text"
//           placeholder="Search rooms by name or language..."
//           className="chat-room-search"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           aria-label="Search chat rooms"
//         />
//         <ul className="chat-room-list">
//           {filteredRooms.length ? (
//             filteredRooms.map((room) => (
//               <li key={room.name} className="chat-room-card">
//                 <h3>
//                   {room.emoji} {room.name}
//                 </h3>
//                 <p>Active Users: {room.users}</p>
//                 <button
//                   className="btn-primary"
//                   onClick={() => setJoinedRoom(room.name)}
//                   aria-label={`Join room ${room.name}`}
//                 >
//                   Join Room
//                 </button>
//               </li>
//             ))
//           ) : (
//             <p>No rooms found.</p>
//           )}
//         </ul>
//       </section>
//     </div>
//   );
// };

// export default JoinChat;
