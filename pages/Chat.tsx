import React, { useState, useRef, useEffect } from 'react';
import { PageProps, Page } from '../types';
import { GoogleGenAI, Chat as GenAIChat, GenerateContentResponse } from "@google/genai";

const Chat: React.FC<PageProps> = ({ onNavigate }) => {
  const [messages, setMessages] = useState<{id: number, sender: string, text: string}[]>([
    { id: 1, sender: 'oracle', text: 'Greetings, Sarah. I see you are on Day 12 of your cycle. Estrogen is peaking. How are you feeling today?' },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [chatSession, setChatSession] = useState<GenAIChat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: "You are Cyber Oracle, an AI assistant for a women's health app called CYBERFLOW. You help users track their cycle, understand symptoms, and provide wellness advice. You are knowledgeable, empathetic, and use a cool, slightly futuristic tone fitting the 'Cyber' theme. Current user context: Cycle Day 12, Estrogen peaking.",
        },
      });
      setChatSession(chat);
    } catch (e) {
      console.error("Failed to initialize AI", e);
    }
  }, []);

  const handleSend = async () => {
    if (!inputValue.trim()) return;
    
    const newUserMsg = { id: Date.now(), sender: 'user', text: inputValue };
    setMessages(prev => [...prev, newUserMsg]);
    const currentInput = inputValue;
    setInputValue('');

    if (!chatSession) {
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'oracle', text: "System offline. Please check API configuration." }]);
      return;
    }

    const responseId = Date.now() + 1;
    setMessages(prev => [...prev, { id: responseId, sender: 'oracle', text: '' }]);

    try {
      const result = await chatSession.sendMessageStream({ message: currentInput });
      let fullText = '';
      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          fullText += c.text;
          setMessages(prev => prev.map(msg => 
            msg.id === responseId ? { ...msg, text: fullText } : msg
          ));
        }
      }
    } catch (error) {
      console.error("Chat error", error);
      setMessages(prev => prev.map(msg => 
        msg.id === responseId ? { ...msg, text: "Error connecting to Cyber Oracle network." } : msg
      ));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-140px)] animate-in fade-in zoom-in duration-300">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-none">
        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate(Page.COMMUNITY)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-surface-border text-slate-500 dark:text-gray-400 transition-colors">
             <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary via-purple-500 to-blue-500 p-[2px] animate-pulse">
               <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center">
                 <span className="material-symbols-outlined text-white text-lg">auto_awesome</span>
               </div>
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background-light dark:border-background-dark"></div>
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-white font-display tracking-tight">CYBER ORACLE</h1>
            <p className="text-xs font-bold text-primary uppercase tracking-wider">Online • AI Powered</p>
          </div>
        </div>
        <button className="text-gray-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">more_vert</span>
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-white dark:bg-card-dark rounded-2xl border border-gray-200 dark:border-surface-border shadow-sm overflow-hidden flex flex-col relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
        
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] md:max-w-[70%] rounded-2xl p-4 shadow-sm ${
                msg.sender === 'user' 
                  ? 'bg-primary text-white rounded-br-none' 
                  : 'bg-gray-100 dark:bg-surface-border text-slate-800 dark:text-gray-100 rounded-bl-none'
              }`}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                <span className={`text-[10px] block mt-1 opacity-70 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-gray-50 dark:bg-[#1a0c17] border-t border-gray-200 dark:border-surface-border">
          <div className="flex gap-3">
             <button className="p-3 rounded-xl bg-gray-200 dark:bg-surface-border text-gray-500 dark:text-gray-400 hover:text-primary transition-colors">
               <span className="material-symbols-outlined">add_circle</span>
             </button>
             <div className="flex-1 relative">
               <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about your cycle, symptoms, or health..." 
                  className="w-full h-full bg-white dark:bg-card-dark border border-gray-200 dark:border-surface-border rounded-xl pl-4 pr-12 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-slate-900 dark:text-white placeholder:text-gray-400"
               />
               <button 
                  onClick={handleSend}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-primary rounded-lg text-white shadow-neon hover:scale-105 transition-transform"
               >
                 <span className="material-symbols-outlined text-[18px]">send</span>
               </button>
             </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Chat;