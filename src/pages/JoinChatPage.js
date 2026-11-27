// import React, { useState, useEffect } from "react";
// import ChatRoom from "./ChatRoom";
// import "../styles/joinChat.css";

// const rooms = [
//   { name: "Global English", activeUsers: 18 },
//   { name: "Spanish Hangout", activeUsers: 10 },
//   { name: "Hindi Corner", activeUsers: 14 },
// ];

// const JoinChatPage = () => {
//   const [joinedRoom, setJoinedRoom] = useState(null);
//   const [currentUser, setCurrentUser] = useState(null);

//   useEffect(() => {
//   const user = JSON.parse(localStorage.getItem("user"));
//   console.log("Current User in JoinChatPage:", user); // ✅ Add this
//   setCurrentUser(user);
// }, []);


//   if (joinedRoom && currentUser) {
//     return (
//       <ChatRoom
//         roomName={joinedRoom}
//         currentUser={currentUser}
//         onLeave={() => setJoinedRoom(null)}
//       />
//     );
//   }

//   return (
//     <div className="page-container">
//       <h1 className="page-title">Join Chat</h1>
//       <p>Browse and join public chat rooms or start your own.</p>

//       <section className="chat-room-section">
//         <ul className="chat-room-list">
//           {rooms.map(({ name, activeUsers }) => (
//             <li key={name} className="chat-room-card">
//               <h3>{name}</h3>
//               <p>Active Users: {activeUsers}</p>
//               <button className="btn-primary" onClick={() => setJoinedRoom(name)}>
//                 Join Room
//               </button>
//             </li>
//           ))}
//         </ul>
//       </section>
//     </div>
//   );
// };

// export default JoinChatPage;
