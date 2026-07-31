"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./Chatbot.module.css";

type Message = {
  role: "user" | "assistant";
  content: string;
  options?: string[];
};

type ChatState = "ASK_NAME" | "ASK_PHONE" | "ASK_PASSWORD" | "NORMAL";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi there! ✨ I'm Aura, your personal stylist. Could I get your name first? (Or just type 'skip' to browse)" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [chatState, setChatState] = useState<ChatState>("ASK_NAME");
  const [leadData, setLeadData] = useState({ name: "", phone: "", password: "" });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const processUserMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = { role: "user", content: text };
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      // Simulate human typing delay for more engaging UX (800ms to 1800ms)
      await new Promise(r => setTimeout(r, Math.random() * 1000 + 800));

      if (chatState === "ASK_NAME") {
        const lowerText = text.toLowerCase();
        if (lowerText === "skip" || lowerText === "no" || lowerText.includes("later")) {
          setChatState("NORMAL");
          setMessages(prev => [...prev, { 
            role: "assistant", 
            content: "No worries! 💎 What kind of jewelry are you looking for today?",
            options: ["Necklaces", "Earrings", "Rings", "All Categories"]
          }]);
          setIsTyping(false);
          return;
        }
        setLeadData(prev => ({ ...prev, name: text }));
        setMessages(prev => [...prev, { role: "assistant", content: `Nice to meet you, ${text}! ✨ Could you provide your 10-digit phone number so I can check for any personalized offers? (Or type 'skip' to browse)` }]);
        setChatState("ASK_PHONE");
        setIsTyping(false);
        return;
      }

      if (chatState === "ASK_PHONE") {
        const lowerText = text.toLowerCase();
        if (lowerText === "skip" || lowerText === "no" || lowerText.includes("later")) {
          setChatState("NORMAL");
          setMessages(prev => [...prev, { 
            role: "assistant", 
            content: "That's completely fine! Let's find you some beautiful jewelry. What are you looking for?",
            options: ["Necklaces", "Earrings", "Rings", "All Categories"]
          }]);
          setIsTyping(false);
          return;
        }

        const phone = text.replace(/[^0-9]/g, '');
        if (phone.length < 10) {
           setMessages(prev => [...prev, { role: "assistant", content: "That doesn't look like a valid phone number. Please enter a 10-digit number, or type 'skip'." }]);
           setIsTyping(false);
           return;
        }

        setLeadData(prev => ({ ...prev, phone }));
        
        // Verify User
        const res = await fetch("/api/chat/verify-user", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone }),
        });
        const data = await res.json();
        
        if (data.exists) {
          setMessages(prev => [...prev, { 
            role: "assistant", 
            content: `Welcome back, ${data.customer.name}! 🎉 How can I help you today?`,
            options: ["Necklaces", "Earrings", "Rings", "All Categories"]
          }]);
          setChatState("NORMAL");
        } else {
          setMessages(prev => [...prev, { role: "assistant", content: `Thanks! It looks like you're new here. Please create a quick password to set up your account and save your wishlist.` }]);
          setChatState("ASK_PASSWORD");
        }
        setIsTyping(false);
        return;
      }

      if (chatState === "ASK_PASSWORD") {
        const password = text;
        
        // Create User
        await fetch("/api/chat/create-user", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: leadData.name, phone: leadData.phone, password }),
        });
        
        setMessages(prev => [...prev, { 
          role: "assistant", 
          content: `Account created successfully! 🎊 How can I help you shop today?`,
          options: ["Necklaces", "Earrings", "Rings", "All Categories"]
        }]);
        setChatState("NORMAL");
        setIsTyping(false);
        return;
      }

      // Normal Chat Flow
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: messages }),
      });
      
      const data = await res.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.reply, options: data.options }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: "assistant", content: "Oops, I seem to have lost connection. Please try again later!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input;
    setInput("");
    await processUserMessage(text);
  };

  const handleOptionClick = (option: string) => {
    processUserMessage(option);
  };

  return (
    <>
      <button 
        className={`${styles.chatToggle} ${isOpen ? styles.hide : ""}`}
        onClick={() => setIsOpen(true)}
        aria-label="Open sales assistant chat"
      >
        <span className={styles.chatIcon}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </span>
      </button>

      {isOpen && (
        <div className={styles.chatWindow}>
          <div className={styles.chatHeader}>
            <div className={styles.agentInfo}>
              <div className={styles.avatar}>✨</div>
              <div>
                <h4>Aura Assistant</h4>
                <p>Typically replies instantly</p>
              </div>
            </div>
            <button className={styles.closeBtn} onClick={() => setIsOpen(false)} aria-label="Close chat">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <div className={styles.messagesContainer}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`${styles.messageWrapper} ${msg.role === "user" ? styles.user : styles.assistant}`}>
                <div>
                  <div className={styles.messageBubble} dangerouslySetInnerHTML={{ __html: msg.content }}></div>
                  {msg.options && (
                    <div className={styles.optionsContainer}>
                      {msg.options.map((opt, i) => (
                        <button 
                          key={i} 
                          className={styles.optionButton} 
                          onClick={() => handleOptionClick(opt)}
                          disabled={isTyping}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className={`${styles.messageWrapper} ${styles.assistant}`}>
                <div className={`${styles.messageBubble} ${styles.typing}`}>
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {chatState !== "NORMAL" ? (
            <form onSubmit={handleSubmit} className={styles.inputArea}>
              <input
                type={chatState === "ASK_PASSWORD" ? "password" : "text"}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={chatState === "ASK_PASSWORD" ? "Enter a password..." : "Type here..."}
                className={styles.input}
                aria-label="Chat message"
              />
              <button type="submit" className={styles.sendBtn} disabled={!input.trim() || isTyping}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </form>
          ) : (
            <div style={{ padding: '10px', textAlign: 'center', fontSize: '12px', color: 'rgba(255,255,255,0.4)', background: 'rgba(14,5,24,0.8)' }}>
              Please select an option above to continue
            </div>
          )}
        </div>
      )}
    </>
  );
}
