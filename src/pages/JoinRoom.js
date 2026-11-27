// // import React, { useState, useEffect, useRef } from "react";
// // import "../styles/joinRoom.css";

// // const JoinRoom = ({ roomName = "Global English", onLeave }) => {
// //   const [messages, setMessages] = useState([
// //     { id: 1, sender: "System", text: `Welcome to ${roomName} room!` },
// //   ]);
// //   const [input, setInput] = useState("");
// //   const messagesEndRef = useRef(null);




// //   // Scroll to bottom on new message
// //   useEffect(() => {
// //     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
// //   }, [messages]);

// //   const handleSend = () => {
// //     if (!input.trim()) return;

// //     const newMessage = {
// //       id: Date.now(),
// //       sender: "You",
// //       text: input.trim(),
// //     };

// //     setMessages((prev) => [...prev, newMessage]);
// //     setInput("");
// //   };

// //   const handleInputKey = (e) => {
// //     if (e.key === "Enter") handleSend();
// //   };

// //   return (
// //     <div className="join-room-container">
// //       <header className="join-room-header">
// //         <h2>{roomName}</h2>
// //         <button className="btn-leave" onClick={onLeave}>
// //           Leave Room
// //         </button>
// //       </header>

// //       <div className="messages-container">
// //         {messages.map(({ id, sender, text }) => (
// //           <div
// //             key={id}
// //             className={`message ${sender === "You" ? "message-sent" : "message-received"}`}
// //           >
// //             <span className="message-sender">{sender}:</span> {text}
// //           </div>
// //         ))}
// //         <div ref={messagesEndRef} />
// //       </div>

// //       <div className="input-container">
// //         <input
// //           type="text"
// //           placeholder="Type your message..."
// //           value={input}
// //           onChange={(e) => setInput(e.target.value)}
// //           onKeyDown={handleInputKey}
// //           className="message-input"
// //         />
// //         <button className="btn-send" onClick={handleSend}>
// //           Send
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default JoinRoom;




// import React, { useState, useEffect, useRef } from "react";
// import "../styles/joinRoom.css";

// const JoinRoom = ({ roomName = "Global English", onLeave }) => {
//   const [messages, setMessages] = useState([
//     { id: 1, sender: "System", text: `Welcome to ${roomName} room!` },
//   ]);
//   const [input, setInput] = useState("");
//   const messagesEndRef = useRef(null);


//   //socket io establish
//   <script src="/socket.io/socket.io.js">
//   </script>



//   // Scroll to bottom on new message
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const handleSend = () => {
//     if (!input.trim()) return;

//     const newMessage = {
//       id: Date.now(),
//       sender: "You",
//       text: input.trim(),
//     };

//     setMessages((prev) => [...prev, newMessage]);
//     setInput("");
//   };

//   const handleInputKey = (e) => {
//     if (e.key === "Enter") handleSend();
//   };

//   return (
//     <div className="join-room-container">
//       <header className="join-room-header">
//         <h2>{roomName}</h2>
//         <button className="btn-leave" onClick={onLeave}>
//           Leave Room
//         </button>
//       </header>

//       <div className="messages-container">
//         {messages.map(({ id, sender, text }) => (
//           <div
//             key={id}
//             className={`message ${sender === "You" ? "message-sent" : "message-received"}`}
//           >
//             <span className="message-sender">{sender}:</span> {text}
//           </div>
//         ))}
//         <div ref={messagesEndRef} />
//       </div>

// <div>
//  <input type="text"></input>
// </div>

//       <div className="input-container">
//         <input
//           type="text"
//           placeholder="Type your message..."
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={handleInputKey}
//           className="message-input"
//         />
//         <button className="btn-send" onClick={handleSend}>
//           Send
//         </button>
//       </div>
//     </div>
//   );
// };

// export default JoinRoom;
