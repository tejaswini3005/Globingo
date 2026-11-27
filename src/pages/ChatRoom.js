// import React, { useEffect, useState, useRef, useCallback } from "react";
// import { io } from "socket.io-client";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import "../styles/chatRoom.css";
// import ChatSidebar from "../components/ChatSideBar";
// import { useNavigate } from "react-router-dom";

// const ChatRoom = () => {
//   const navigate = useNavigate();
//   const socketRef = useRef(null); // persistent socket instance

//   const [currentUser, setCurrentUser] = useState(() => {
//     try {
//       const storedUser = sessionStorage.getItem("user");
//       return storedUser ? JSON.parse(storedUser) : null;
//     } catch {
//       return null;
//     }
//   });

//   const [allMessages, setAllMessages] = useState([]);
//   const [activeUsers, setActiveUsers] = useState([]);
//   const [selectedRecipient, setSelectedRecipient] = useState(null);
//   const [currentMessage, setCurrentMessage] = useState("");
//   const messagesEndRef = useRef(null);

//   const addMessage = useCallback((msgData) => {
//     setAllMessages((prevMessages) => [...prevMessages, msgData]);
//   }, []);

//   useEffect(() => {
//     if (!currentUser) {
//       toast.info("Please log in to participate in the chat.");
//       navigate("/login");
//       return;
//     }

//     if (!socketRef.current) {
//       const socket = io("http://localhost:5002");
//       socketRef.current = socket;

//       socket.on("connect", () => {
//         socket.emit("userConnected", {
//           username: currentUser.username,
//           userId: currentUser.id,
//           language: currentUser.language,
//         });
//       });

//       socket.on("disconnect", (reason) => {
//         setActiveUsers([]);
//         setSelectedRecipient(null);
//         toast.error("Disconnected from chat server: " + reason);
//       });

//       socket.on("connect_error", (err) => {
//         toast.error("Connection failed. Please try again later.");
//         console.error("Socket connection error:", err.message);
//       });

//       socket.on("privateMessage", (msgData) => {
//         addMessage(msgData);
//       });

//       socket.on("userListUpdate", (users) => {
//         const otherUsers = users.filter((u) => u.userId !== currentUser.id);
//         setActiveUsers(otherUsers);

//         if (
//           selectedRecipient &&
//           !otherUsers.some((u) => u.userId === selectedRecipient.userId)
//         ) {
//           setSelectedRecipient(null);
//           toast.info(`${selectedRecipient.username} went offline.`);
//         }
//       });

//       socket.on("messageError", (error) => {
//         toast.error(error.message || "Message error occurred.");
//       });

//       // Optional: clean disconnect on tab close
//       window.onbeforeunload = () => {
//         if (socketRef.current) socketRef.current.disconnect();
//       };
//     } else {
//       // Re-emit userConnected in case socket is already there
//       socketRef.current.emit("userConnected", {
//         username: currentUser.username,
//         userId: currentUser.id,
//         language: currentUser.language,
//       });
//     }

//     // ❌ NO disconnection on cleanup to keep socket persistent

//     return () => {
//       // no socket.disconnect() here to keep it alive across rerenders
//       // listener cleanup is optional unless you dynamically rebind
//     };
//   }, [currentUser, selectedRecipient, addMessage, navigate]);

//   const filteredMessages = allMessages.filter((msg) => {
//     return (
//       (msg.senderId === currentUser?.id &&
//         msg.recipientId === selectedRecipient?.userId) ||
//       (msg.senderId === selectedRecipient?.userId &&
//         msg.recipientId === currentUser?.id)
//     );
//   });

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [filteredMessages]);

//   const handleSendMessage = () => {
//     const text = currentMessage.trim();
//     if (!text || !selectedRecipient || !socketRef.current?.connected) return;

//     socketRef.current.emit("privateMessage", {
//       text,
//       sender: currentUser.username,
//       senderId: currentUser.id,
//       recipientId: selectedRecipient.userId,
//     });
//     setCurrentMessage("");
//   };

//   const handleLogout = () => {
//     sessionStorage.removeItem("user");
//     sessionStorage.removeItem("token");
//     setCurrentUser(null);
//     setSelectedRecipient(null);
//     setAllMessages([]);
//     setActiveUsers([]);
//     if (socketRef.current) {
//       socketRef.current.disconnect(); // ✅ disconnect only on logout
//       socketRef.current = null;
//     }
//     toast.success("Logged out successfully.");
//     navigate("/login");
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") handleSendMessage();
//   };

//   const selectUserToChat = (user) => setSelectedRecipient(user);

//   return (
//     <div className="chat-container">
//       <ToastContainer position="top-center" />
//       <div className="app-sidebar">
//         <ChatSidebar onLogout={handleLogout} />
//       </div>

//       <div className="user-list-sidebar">
//         <h2>Online Users</h2>
//         <ul className="user-list">
//           {currentUser && (
//             <li className="current-user">
//               <span className="user-status online"></span>
//               {currentUser.username} (You)
//             </li>
//           )}
//           {activeUsers.length > 0 ? (
//             activeUsers.map((user) => (
//               <li
//                 key={user.userId}
//                 className={
//                   selectedRecipient?.userId === user.userId ? "selected" : ""
//                 }
//                 onClick={() => selectUserToChat(user)}
//               >
//                 <span className="user-status online"></span>
//                 {user.username}
//               </li>
//             ))
//           ) : (
//             <li className="no-users">No other users online yet.</li>
//           )}
//         </ul>
//       </div>

//       <div className="chat-main">
//         <div className="chat-header">
//           <h1>
//             {selectedRecipient
//               ? `Chatting with ${selectedRecipient.username}`
//               : "Select a user to chat"}
//           </h1>
//         </div>

//         <div className="chat-messages">
//           {selectedRecipient ? (
//             filteredMessages.length > 0 ? (
//               filteredMessages.map((msg, index) => (
//                 <div
//                   key={index}
//                   className={`message-bubble ${
//                     msg.senderId === currentUser.id ? "sent" : "received"
//                   }`}
//                 >
//                   <span className="message-sender">
//                     {msg.senderId === currentUser.id ? "You" : msg.sender}
//                   </span>
//                   <p className="message-text">{msg.text}</p>
//                   {msg.timestamp && (
//                     <span className="message-timestamp">
//                       {new Date(msg.timestamp).toLocaleTimeString([], {
//                         hour: "2-digit",
//                         minute: "2-digit",
//                       })}
//                     </span>
//                   )}
//                 </div>
//               ))
//             ) : (
//               <div className="no-messages">
//                 Start a conversation with {selectedRecipient.username}!
//               </div>
//             )
//           ) : (
//             <div className="no-messages">
//               Select a user from the "Online Users" list to start chatting.
//             </div>
//           )}
//           <div ref={messagesEndRef} />
//         </div>

//         <div className="chat-input-area">
//           <input
//             type="text"
//             placeholder={
//               selectedRecipient
//                 ? `Message ${selectedRecipient.username}...`
//                 : "Select a user to type..."
//             }
//             className="message-input"
//             value={currentMessage}
//             onChange={(e) => setCurrentMessage(e.target.value)}
//             onKeyPress={handleKeyPress}
//             disabled={
//               !currentUser || !selectedRecipient || !socketRef.current?.connected
//             }
//           />
//           <button
//             onClick={handleSendMessage}
//             className="send-button"
//             disabled={
//               !currentUser || !selectedRecipient || !socketRef.current?.connected
//             }
//           >
//             Send
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChatRoom;
import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useContext,
} from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/chatRoom.css";
import ChatSidebar from "../components/ChatSideBar";
import { useNavigate } from "react-router-dom";
import { SocketContext } from "../context/SocketContext";

const ChatRoom = () => {
  const navigate = useNavigate();
  const socket = useContext(SocketContext);

  const [currentUser, setCurrentUser] = useState(null);
  const [allMessages, setAllMessages] = useState({});
  const [activeUsers, setActiveUsers] = useState([]);
  const [selectedRecipient, setSelectedRecipient] = useState(null);
  const [currentMessage, setCurrentMessage] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    const storedMessages = sessionStorage.getItem("chatMessages");

    if (!storedUser) {
      toast.info("Please log in to participate in the chat.");
      navigate("/login");
    } else {
      setCurrentUser(JSON.parse(storedUser));
      if (storedMessages) {
        setAllMessages(JSON.parse(storedMessages));
      }
    }
  }, [navigate]);

  useEffect(() => {
    sessionStorage.setItem("chatMessages", JSON.stringify(allMessages));
  }, [allMessages]);

  const addMessage = useCallback(
    (msg) => {
      if (!msg.senderId || !msg.recipientId) return;
      const otherUserId =
        msg.senderId === currentUser.id ? msg.recipientId : msg.senderId;
      setAllMessages((prev) => ({
        ...prev,
        [otherUserId]: [...(prev[otherUserId] || []), msg],
      }));
    },
    [currentUser?.id]
  );

  useEffect(() => {
    if (!currentUser || !socket || !socket.connected) return;

    socket.emit("userConnected", {
      username: currentUser.username,
      userId: currentUser.id,
      language: currentUser.language,
    });

    const handlePrivateMessage = (msgData) => {
      addMessage(msgData);
    };

    const handleUserList = (users) => {
      const otherUsers = users.filter((u) => u.userId !== currentUser.id);
      setActiveUsers(otherUsers);

      if (
        selectedRecipient &&
        !otherUsers.some((u) => u.userId === selectedRecipient.userId)
      ) {
        setSelectedRecipient(null);
        toast.info(`${selectedRecipient.username} went offline.`);
      }
    };

    socket.on("privateMessage", handlePrivateMessage);
    socket.on("userListUpdate", handleUserList);
    socket.on("connect_error", (err) => {
      toast.error("Connection failed. Please try again.");
      console.error("Socket error:", err.message);
    });
    socket.on("disconnect", (reason) => {
      toast.warn("Disconnected from server: " + reason);
      setActiveUsers([]);
      setSelectedRecipient(null);
    });

    return () => {
      socket.off("privateMessage", handlePrivateMessage);
      socket.off("userListUpdate", handleUserList);
    };
  }, [currentUser, selectedRecipient, addMessage, socket]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedRecipient, allMessages]);

  const handleSendMessage = () => {
    const text = currentMessage.trim();
    if (!text || !selectedRecipient || !socket?.connected) return;

    const msg = {
      text,
      sender: currentUser.username,
      senderId: currentUser.id,
      recipientId: selectedRecipient.userId,
    };

    socket.emit("privateMessage", msg);
    setCurrentMessage("");
  };

  const handleLogout = () => {
    sessionStorage.clear();
    setCurrentUser(null);
    setSelectedRecipient(null);
    setAllMessages({});
    setActiveUsers([]);
    if (socket?.connected) socket.disconnect();
    toast.success("Logged out successfully.");
    navigate("/login");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSendMessage();
  };

  const selectUserToChat = (user) => setSelectedRecipient(user);

  const filteredMessages = selectedRecipient
    ? allMessages[selectedRecipient.userId] || []
    : [];

  return (
    <div className="chat-container">
      <ToastContainer position="top-center" />
      <div className="app-sidebar">
        <ChatSidebar onLogout={handleLogout} />
      </div>

      <div className="user-list-sidebar">
        <h2>Online Users</h2>
        <ul className="user-list">
          {currentUser && (
            <li className="current-user">
              <span className="user-status online"></span>
              {currentUser.username} (You)
            </li>
          )}
          {activeUsers.length > 0 ? (
            activeUsers.map((user) => (
              <li
                key={user.userId}
                className={
                  selectedRecipient?.userId === user.userId ? "selected" : ""
                }
                onClick={() => selectUserToChat(user)}
              >
                <span className="user-status online"></span>
                {user.username}
              </li>
            ))
          ) : (
            <li className="no-users">No other users online yet.</li>
          )}
        </ul>
      </div>

      <div className="chat-main">
        <div className="chat-header">
          <h1>
            {selectedRecipient
              ? `Chatting with ${selectedRecipient.username}`
              : "Select a user to chat"}
          </h1>
        </div>

        <div className="chat-messages">
          {selectedRecipient ? (
            filteredMessages.length > 0 ? (
              filteredMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`message-bubble ${
                    msg.senderId === currentUser.id ? "sent" : "received"
                  }`}
                >
                  <span className="message-sender">
                    {msg.senderId === currentUser.id ? "You" : msg.sender}
                  </span>

                  {msg.translated ? (
                    <>
                      <p className="message-text translated">{msg.text}</p>
                      <p className="message-original">
                        ({msg.originalText})
                      </p>
                    </>
                  ) : (
                    <p className="message-text">{msg.text}</p>
                  )}

                  {msg.timestamp && (
                    <span className="message-timestamp">
                      {new Date(msg.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  )}
                </div>
              ))
            ) : (
              <div className="no-messages">
                Start a conversation with {selectedRecipient.username}!
              </div>
            )
          ) : (
            <div className="no-messages">
              Select a user from the "Online Users" list to start chatting.
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <input
            type="text"
            placeholder={
              selectedRecipient
                ? `Message ${selectedRecipient.username}...`
                : "Select a user to type..."
            }
            className="message-input"
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={!currentUser || !selectedRecipient || !socket?.connected}
          />
          <button
            onClick={handleSendMessage}
            className="send-button"
            disabled={!currentUser || !selectedRecipient || !socket?.connected}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatRoom;
