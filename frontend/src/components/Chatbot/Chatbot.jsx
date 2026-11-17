
import { useState, useRef, useEffect } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faGem,
  faComments,
  faXmark,
  faPaperPlane,
  faRobot,
  faUser,
  faTrash,
  faMinus,
} from "@fortawesome/free-solid-svg-icons";

const Chatbot = () => {

  // Chatbot open / close
  const [isOpen, setIsOpen] = useState(false);

  // Input state
  const [input, setInput] = useState("");

  // Typing state
  const [isTyping, setIsTyping] = useState(false);

  // Chat messages
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Welcome to Jewelora! ✨",
      time: new Date(),
    },
    {
      id: 2,
      sender: "bot",
      text: "Hello! I'm your personal jewellery assistant. How can I help you today?",
      time: new Date(),
    },
  ]);

  // Auto scroll reference
  const messagesEndRef = useRef(null);

  // Quick questions
  const quickQuestions = [
    "Show me gold rings",
    "Show me necklaces",
    "Suggest a gift",
    "Shipping information",
    "Return policy",
  ];

  // Auto scroll when new message arrives
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  // Send message
  const handleSendMessage = (message = input) => {

    const text = message.trim();

    if (!text || isTyping) return;

    // User message
    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: text,
      time: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    setInput("");

    // Temporary bot response
    setIsTyping(true);

    setTimeout(() => {

      const botMessage = {
        id: Date.now() + 1,
        sender: "bot",
        text: "Thank you for contacting Jewelora! ✨ Our AI assistant will be connected soon. How else can I help you?",
        time: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);

      setIsTyping(false);

    }, 1200);

  };

  // Enter key
  const handleKeyDown = (e) => {

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }

  };

  // Clear chat
  const handleClearChat = () => {

    setMessages([
      {
        id: Date.now(),
        sender: "bot",
        text: "Welcome back to Jewelora! ✨ How can I help you?",
        time: new Date(),
      },
    ]);

    setIsTyping(false);

  };

  // Format time
  const formatTime = (date) => {

    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  };

  return (
    <>

      {/* Floating Chat Button */}

      {!isOpen && (

        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open chatbot"
          className="fixed bottom-6 right-6 z-[9999] w-16 h-16 rounded-full bg-[#3D2B1F] text-[#E5C18A] shadow-2xl flex items-center justify-center hover:bg-[#5A402C] hover:scale-110 transition-all duration-300"
        >

          <FontAwesomeIcon
            icon={faComments}
            className="text-2xl"
          />

          <span className="absolute top-1 right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>

        </button>

      )}

      {/* Chatbot Window */}

      {isOpen && (

        <div className="fixed bottom-5 right-5 z-[9999] w-[calc(100%-40px)] sm:w-[380px] h-[560px] max-h-[85vh] bg-[#FCF6ED] rounded-2xl shadow-2xl border border-[#E5C18A] flex flex-col overflow-hidden">

          {/* Header */}

          <div className="bg-[#3D2B1F] px-4 py-4 flex items-center justify-between shrink-0">

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-full bg-[#E5C18A] flex items-center justify-center">

                <FontAwesomeIcon
                  icon={faGem}
                  className="text-[#3D2B1F] text-xl"
                />

              </div>

              <div>

                <h3 className="text-white font-semibold text-base">
                  Jewelora Assistant
                </h3>

                <p className="text-[#E5C18A] text-xs mt-1">

                  <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-1"></span>

                  Online | Jewellery Support

                </p>

              </div>

            </div>

            <div className="flex items-center gap-3">

              {/* Clear Chat */}

              <button
                onClick={handleClearChat}
                title="Clear chat"
                className="text-[#E5C18A] hover:text-white transition"
              >

                <FontAwesomeIcon icon={faTrash} />

              </button>

              {/* Minimize */}

              <button
                onClick={() => setIsOpen(false)}
                title="Close chatbot"
                className="text-[#E5C18A] hover:text-white transition"
              >

                <FontAwesomeIcon icon={faMinus} />

              </button>

              {/* Close */}

              <button
                onClick={() => setIsOpen(false)}
                title="Close chatbot"
                className="text-[#E5C18A] hover:text-white transition"
              >

                <FontAwesomeIcon icon={faXmark} />

              </button>

            </div>

          </div>

          {/* Welcome Banner */}

          <div className="bg-[#F5E8D5] px-4 py-3 text-center border-b border-[#E8DCCB] shrink-0">

            <p className="text-sm text-[#3D2B1F] font-medium">

              ✨ Discover Elegance with Jewelora

            </p>

            <p className="text-xs text-[#8B735B] mt-1">

              Your personal jewellery shopping assistant

            </p>

          </div>

          {/* Messages Area */}

          <div className="flex-1 overflow-y-auto p-4 space-y-4">

            {/* Messages */}

            {messages.map((message) => (

              <div
                key={message.id}
                className={`flex items-end gap-2 ${
                  message.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                {/* Bot Avatar */}

                {message.sender === "bot" && (

                  <div className="w-8 h-8 rounded-full bg-[#3D2B1F] flex items-center justify-center shrink-0">

                    <FontAwesomeIcon
                      icon={faRobot}
                      className="text-[#E5C18A] text-sm"
                    />

                  </div>

                )}

                {/* Message Bubble */}

                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl shadow-sm ${
                    message.sender === "user"
                      ? "bg-[#3D2B1F] text-white rounded-br-sm"
                      : "bg-white text-[#3D2B1F] border border-[#E8DCCB] rounded-bl-sm"
                  }`}
                >

                  <p className="text-sm leading-relaxed break-words">
                    {message.text}
                  </p>

                  <p
                    className={`text-[10px] mt-2 text-right ${
                      message.sender === "user"
                        ? "text-[#E5C18A]"
                        : "text-[#A8957F]"
                    }`}
                  >

                    {formatTime(message.time)}

                  </p>

                </div>

                {/* User Avatar */}

                {message.sender === "user" && (

                  <div className="w-8 h-8 rounded-full bg-[#E5C18A] flex items-center justify-center shrink-0">

                    <FontAwesomeIcon
                      icon={faUser}
                      className="text-[#3D2B1F] text-sm"
                    />

                  </div>

                )}

              </div>

            ))}

            {/* Typing Indicator */}

            {isTyping && (

              <div className="flex items-center gap-2">

                <div className="w-8 h-8 rounded-full bg-[#3D2B1F] flex items-center justify-center">

                  <FontAwesomeIcon
                    icon={faRobot}
                    className="text-[#E5C18A] text-sm"
                  />

                </div>

                <div className="bg-white border border-[#E8DCCB] px-4 py-3 rounded-xl">

                  <div className="flex gap-1">

                    <span className="w-2 h-2 bg-[#B58A50] rounded-full animate-bounce"></span>

                    <span className="w-2 h-2 bg-[#B58A50] rounded-full animate-bounce [animation-delay:0.2s]"></span>

                    <span className="w-2 h-2 bg-[#B58A50] rounded-full animate-bounce [animation-delay:0.4s]"></span>

                  </div>

                </div>

              </div>

            )}

            <div ref={messagesEndRef} />

          </div>

          {/* Quick Questions */}

          {messages.length <= 2 && (

            <div className="px-4 pb-3 shrink-0">

              <p className="text-xs text-[#8B735B] mb-2 font-medium">

                Quick Questions

              </p>

              <div className="flex flex-wrap gap-2">

                {quickQuestions.map((question, index) => (

                  <button
                    key={index}
                    onClick={() => handleSendMessage(question)}
                    disabled={isTyping}
                    className="text-xs px-3 py-2 rounded-full border border-[#B58A50] text-[#704B2A] hover:bg-[#F5E8D5] transition disabled:opacity-50"
                  >

                    {question}

                  </button>

                ))}

              </div>

            </div>

          )}

          {/* Input Area */}

          <div className="p-4 bg-white border-t border-[#E8DCCB] shrink-0">

            <div className="flex items-center gap-2 bg-[#FCF6ED] border border-[#E5C18A] rounded-full px-4 py-2">

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about jewellery..."
                className="flex-1 min-w-0 bg-transparent outline-none text-sm text-[#3D2B1F] placeholder:text-[#A8957F]"
              />

              <button
                onClick={() => handleSendMessage()}
                disabled={!input.trim() || isTyping}
                className="w-9 h-9 rounded-full bg-[#3D2B1F] text-[#E5C18A] flex items-center justify-center hover:bg-[#5A402C] disabled:opacity-40 transition"
                aria-label="Send message"
              >

                <FontAwesomeIcon icon={faPaperPlane} />

              </button>

            </div>

            <p className="text-center text-[10px] text-[#A8957F] mt-2">

              Powered by Jewelora ✨

            </p>

          </div>

        </div>

      )}

    </>
  );

};

export default Chatbot;
