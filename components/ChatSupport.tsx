
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, FaqItem, MessageSender } from '../types';
import { getGeminiResponse } from '../services/geminiService';
import { SendIcon, UserIcon, ChatIcon } from './icons';

const predefinedFaqs: FaqItem[] = [
  {
    question: "Where is the campus located?",
    answer: "Our main campus is located at A-25, Bahadurabad, Karachi. You can find a map on our contact page."
  },
  {
    question: "What are the timings for the classes?",
    answer: "Classes are generally held from 9:00 AM to 5:00 PM on weekdays. Specific timings may vary by program."
  },
  {
    question: "Is there any registration fee?",
    answer: "Most of our programs are offered free of cost, thanks to our generous donors. Please check the specific program details for any exceptions."
  }
];

const ChatSupport: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: MessageSender.BOT, text: "Hello! How can I help you? You can ask me a question or select from the FAQs below." }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (query: string) => {
    if (!query.trim()) return;

    const userMessage: ChatMessage = { sender: MessageSender.USER, text: query };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI Logic Flow
    // 1. Check Dialogflow intents (mocked as predefined FAQs)
    const faqMatch = predefinedFaqs.find(faq => faq.question.toLowerCase() === query.toLowerCase());

    if (faqMatch) {
      setTimeout(() => {
        setMessages(prev => [...prev, { sender: MessageSender.BOT, text: faqMatch.answer }]);
        setIsTyping(false);
      }, 800);
    } else {
      // 2. If no match, trigger Gemini for a dynamic answer
      const geminiResponse = await getGeminiResponse(query, predefinedFaqs);
      setMessages(prev => [...prev, { sender: MessageSender.BOT, text: geminiResponse }]);
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col h-[600px] z-50">
      <div className="bg-primary text-white p-4 rounded-t-2xl flex items-center gap-3">
        <ChatIcon className="w-8 h-8"/>
        <div>
            <h3 className="font-bold text-lg">Support Chat & FAQ</h3>
            <p className="text-xs opacity-80">Powered by Gemini AI</p>
        </div>
      </div>
      <div className="flex-1 p-4 overflow-y-auto bg-light">
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-end gap-2 ${msg.sender === MessageSender.USER ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === MessageSender.BOT && <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0 text-lg font-bold">A</div>}
              <div className={`max-w-xs px-4 py-2 rounded-2xl ${msg.sender === MessageSender.USER ? 'bg-secondary text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
             <div className="flex items-end gap-2 justify-start">
               <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0 text-lg font-bold">A</div>
               <div className="px-4 py-3 bg-gray-200 rounded-2xl rounded-bl-none">
                 <div className="flex items-center gap-1">
                   <span className="h-2 w-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                   <span className="h-2 w-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                   <span className="h-2 w-2 bg-gray-500 rounded-full animate-bounce"></span>
                 </div>
               </div>
             </div>
          )}
          <div ref={chatEndRef}></div>
        </div>
      </div>
      <div className="p-4 border-t">
        <div className="mb-3">
          <p className="text-sm font-semibold text-gray-600 mb-2">Frequently Asked Questions:</p>
          <div className="flex flex-wrap gap-2">
            {predefinedFaqs.map(faq => (
              <button
                key={faq.question}
                onClick={() => handleSend(faq.question)}
                className="px-3 py-1 text-xs bg-gray-100 text-primary rounded-full hover:bg-gray-200 transition-colors"
              >
                {faq.question}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend(input)}
            placeholder="Ask a question..."
            className="flex-1 px-4 py-2 bg-light border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary"
          />
          <button onClick={() => handleSend(input)} className="bg-primary text-white p-3 rounded-full hover:bg-green-800 transition-colors">
            <SendIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatSupport;
