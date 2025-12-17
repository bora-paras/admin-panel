import React, { useState } from 'react';
import {
  Search, MoreVertical, MessageCirclePlus, Users, UserPlus, Video, FileText, Mic,
  PhoneMissed, Check, Phone, Info, X, Volume2, Clock, Eraser, Trash2, ThumbsDown,
  MoreHorizontal, ArrowLeft, Plus, Star, Smile, Reply, Share, Camera,
  Image, Volume, MapPin, Send, MicOff, Play,Ban,ChevronUp, ChevronDown
} from 'lucide-react';
import "./FacebookMessages.css";

const chatData = [
  {
    id: 1,
    name: "Horace Keene",
    message: "Have you called them?",
    time: "Just Now",
    unread: 11,
    online: true,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
  },
  {
    id: 2,
    name: "Hollis Tran",
    message: "Video",
    time: "Yesterday",
    online: true,
    isVideo: true,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150"
  },
  {
    id: 3,
    name: "James Albert",
    message: "Project Tools.doc",
    time: "10:20 PM",
    isFile: true,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
  },
  {
    id: 4,
    name: "Debra Jones",
    message: "Audio",
    time: "12:30 PM",
    isAudio: true,
    online: true,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
  },
  {
    id: 5,
    name: "Dina Brown",
    message: "Have you called them?",
    time: "Yesterday",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150"
  },
  {
    id: 6,
    name: "Judy Mercer",
    message: "Missed Call",
    time: "25/July/23",
    isMissedCall: true,
    online: true,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150"
  }
];

function FacebookMessages() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [isChatDropdownVisible, setIsChatDropdownVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const messages = [
    "Hello @Alex Thank you for the beautiful web design ahead schedule.",
    "Hey @John, can you review the code?",
    "Great work @Alex, the UI looks fantastic!",
    "Alex is an amazing designer!",
    "We need to discuss the project with @Alex."
  ];
  // Filter chat list based on search input
  const filteredChats = chatData.filter((chat) =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

   // 🔍 Filter messages based on search query
   const filteredIndices = messages
   .map((msg, index) => (msg.toLowerCase().includes(searchQuery.toLowerCase()) ? index : null))
   .filter((index) => index !== null);

 // 📍 Navigate to next search result
 const goToNext = () => {
   if (filteredIndices.length > 0) {
     setCurrentIndex((prev) => (prev + 1) % filteredIndices.length);
   }
  }
   // 📍 Navigate to previous search result
   const goToPrev = () => {
    if (filteredIndices.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + filteredIndices.length) % filteredIndices.length);
    }
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      console.log("Message Sent:", message);
      setMessage("");
    }
  };

  return (
    <div className="container">
      <div className="A">
        <div className="chat-header">
          <div className="header-content">
            <div className="title-section">
              <h2 className="text-xl font-semibold">All Chats</h2>
            </div>

            <div className="actions-section">
              <button
                className="action-btn"
                onClick={() => setIsSearchVisible(!isSearchVisible)}
              >
                <Search size={20} />
              </button>

              <div className="dropdown">
                <button
                  className="action-btn"
                  onClick={() => setIsDropdownVisible(!isDropdownVisible)}
                >
                  <MoreVertical size={20} />
                </button>

                {isDropdownVisible && (
                  <div className="dropdown-menu">
                    <button className="dropdown-item">
                      <MessageCirclePlus size={18} />
                      <span>New Chat</span>
                    </button>
                    <button className="dropdown-item">
                      <Users size={18} />
                      <span>Create Group</span>
                    </button>
                    <button className="dropdown-item">
                      <UserPlus size={18} />
                      <span>Invite Others</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {isSearchVisible && (
            <div className="search-container">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search"
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button
                className="close-search"
                onClick={() => setIsSearchVisible(false)}
              >
                ×
              </button>
            </div>
          )}
        </div>
        <div className="chat-list">
          {filteredChats.length > 0 ? (
            filteredChats.map((chat) => (
              <div key={chat.id} className="chat-item">
                <div className="chat-item-avatar">
                  <img src={chat.avatar} alt={chat.name} className="rounded-full" />
                  {chat.online && <span className="online-indicator"></span>}
                </div>
                <div className="chat-item-content">
                  <div className="chat-item-info">
                    <h5>{chat.name}</h5>
                    <p className="chat-message">
                      {chat.isVideo && <Video size={14} className="inline mr-1" />}
                      {chat.isFile && <FileText size={14} className="inline mr-1" />}
                      {chat.isAudio && <Mic size={14} className="inline mr-1" />}
                      {chat.isMissedCall && <PhoneMissed size={14} className="inline mr-1 text-red-500" />}
                      {chat.message}
                    </p>
                  </div>
                  <div className="chat-item-meta">
                    <span className="chat-time">{chat.time}</span>
                    {chat.unread && <span className="unread-count">{chat.unread}</span>}
                    {chat.isVideo && <Check size={16} className="text-green-500" />}
                    {chat.isAudio && <Check size={16} className="text-green-500" />}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No chats found</p>
          )}
        </div>
      </div>

      <div className="chat-containers">
        <div className="chat-headers">
          <div className="user-details">
            <div className="d-lg-none">
              <button className="back-button">
                <ArrowLeft size={20} />
              </button>
            </div>
            <div className="avatar">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
                alt="Mark Villiams"
                className="rounded-circle"
              />
            </div>
            <div className="user-info">
              <h5>Mark Villiams</h5>
              <small className="last-seen">Last Seen at 07:15 PM</small>
            </div>
          </div>

          <div className="chat-options">
            <div className="action-buttons">
              <button className="action-btn" onClick={() => setIsSearchVisible(!isSearchVisible)}>
                <Search size={20} />
              </button>
              <button className="action-btn">
                <Video size={20} />
              </button>
              <button className="action-btn">
                <Phone size={20} />
              </button>
              <button className="action-btn">
                <Info size={20} />
              </button>
              <div className="dropdown">
                <button
                  className="action-btn"
                  onClick={() => setIsChatDropdownVisible(!isChatDropdownVisible)}
                >
                  <MoreVertical size={20} />
                </button>
                {isChatDropdownVisible && (
                  <div className="dropdown-menu">
                    <button className="dropdown-item">
                      <X size={18} />
                      <span>Close Chat</span>
                    </button>
                    <button className="dropdown-item">
                      <Volume2 size={18} />
                      <span>Mute Notification</span>
                    </button>
                    <button className="dropdown-item">
                      <Clock size={18} />
                      <span>Disappearing Message</span>
                    </button>
                    <button className="dropdown-item">
                      <Eraser size={18} />
                      <span>Clear Message</span>
                    </button>
                    <button className="dropdown-item">
                      <Trash2 size={18} />
                      <span>Delete Chat</span>
                    </button>
                    <button className="dropdown-item">
                      <ThumbsDown size={18} />
                      <span>Report</span>
                    </button>
                    <button className="dropdown-item">
                      <Ban size={18} />
                      <span>Block</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {isSearchVisible && (
            <div className="chat-search">
              <div className="search-container">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search Chats"
                  className="search-input"
                  value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentIndex(0);
              }}
                />
               <button className="p-1 bg-gray-300 rounded" onClick={goToPrev}>
              <ChevronUp size={18} />
            </button>
            <button className="p-1 bg-gray-300 rounded" onClick={goToNext}>
              <ChevronDown size={18} />
            </button>
          </div>
        )}
      </div>

      {/* 📩 Messages List */}
      <div className="mt-4 space-y-2">
        {messages.map((msg, index) => {
          const isHighlighted = filteredIndices[currentIndex] === index;
          return (
            <div
              key={index}
              className={`p-2 border rounded ${isHighlighted ? "bg-yellow-200" : ""}`}
            >
              {msg}
            </div>
          );
        })}
      </div>
        <div className="chat-body">
          <div className="messages">
            <div className="chat-message">
              <div className="chat-avatar">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150" alt="Mark" />
              </div>
              <div className="message-content">
                <div className="message-header">
                  <h6>Mark Villiams <span>8:16 PM</span></h6>
                  <div className="message-actions">
                    <div className="dropdown">
                      <button
                        className="action-btn"
                        onClick={() => setIsDropdownVisible(!isDropdownVisible)}
                      >
                        <MoreHorizontal size={18} />
                      </button>
                      {isDropdownVisible && (
                        <div className="dropdown-menu">
                          <button className="dropdown-item">
                            <Info size={16} />
                            <span>Message Info</span>
                          </button>
                          <button className="dropdown-item">
                            <Reply size={16} />
                            <span>Reply</span>
                          </button>
                          <button className="dropdown-item">
                            <Smile size={16} />
                            <span>React</span>
                          </button>
                          <button className="dropdown-item">
                            <Share size={16} />
                            <span>Forward</span>
                          </button>
                          <button className="dropdown-item">
                            <Star size={16} />
                            <span>Star Message</span>
                          </button>
                          <button className="dropdown-item">
                            <ThumbsDown size={16} />
                            <span>Report</span>
                          </button>
                          <button className="dropdown-item">
                            <Trash2 size={16} />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="message-text">
                  Hello <span className="mention">@Alex</span> Thank you for the beautiful web design ahead schedule.
                </div>
                <div className="message-actions-bottom">
                  <button className="emoji-btn">
                    <Smile size={16} />
                  </button>
                  <button className="share-btn">
                    <Share size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div className="chat-date">
              <span>Today, July 24</span>
            </div>

            <div className="chat-message right">
              <div className="message-content">
                <div className="message-header">
                  <h6>Alex Smith <span>8:16 PM</span></h6>
                  <div className="message-actions">
                    <div className="dropdown">
                      <button
                        className="action-btn"
                        onClick={() => setIsDropdownVisible(!isDropdownVisible)}
                      >
                        <MoreHorizontal size={18} />
                      </button>
                      {isDropdownVisible && (
                        <div className="dropdown-menu">
                          {/* Same dropdown items as above */}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="voice-message">
                  <button className="play-btn">
                    <Play size={16} />
                  </button>
                  <div className="voice-wave"></div>
                  <span className="duration">0:05</span>
                </div>
                <div className="message-status">
                  <Check size={16} className="text-green-500" />
                </div>
              </div>
              <div className="chat-avatar">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150" alt="Alex" />
              </div>
            </div>
          </div>
        </div>

        <div className="chat-footer">
          <form onSubmit={handleSubmit} className="chat-form">
            <div className="chat-actions">
              <div className="dropdown">
                <button
                  className="action-circle"
                  onClick={() => setIsDropdownVisible(!isDropdownVisible)}
                >
                  <MoreVertical size={20} />
                </button>
                {isDropdownVisible && (
                  <div className="dropdown-menu">
                    <button className="dropdown-item">
                      <FileText size={18} />
                      <span>Document</span>
                    </button>
                    <button className="dropdown-item">
                      <Camera size={18} />
                      <span>Camera</span>
                    </button>
                    <button className="dropdown-item">
                      <Image size={18} />
                      <span>Gallery</span>
                    </button>
                    <button className="dropdown-item">
                      <Volume size={18} />
                      <span>Audio</span>
                    </button>
                    <button className="dropdown-item">
                      <MapPin size={18} />
                      <span>Location</span>
                    </button>
                    <button className="dropdown-item">
                      <UserPlus size={18} />
                      <span>Contact</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="emoji-picker">
              <div className="dropdown">
                <button
                  className="action-circle"
                  onClick={() => setIsDropdownVisible(!isDropdownVisible)}
                >
                  <Smile size={20} />
                </button>
                {isDropdownVisible && (
                  <div className="emoji-menu">
                    <div className="emoji-grid">
                      <button className="emoji-btn">😊</button>
                      <button className="emoji-btn">😂</button>
                      <button className="emoji-btn">❤️</button>
                      <button className="emoji-btn">👍</button>
                      <button className="emoji-btn">🎉</button>
                      <button className="add-emoji">
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mic-action">
              <button className="action-circle">
                <MicOff size={20} />
              </button>
            </div>

            <input
              type="text"
              className="message-input"
              placeholder="Type your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button type="submit" className="send-button" disabled={!message.trim()}>
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default FacebookMessages;