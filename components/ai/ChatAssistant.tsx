import { GoogleGenAI, Chat } from '@google/genai';
import { PaperAirplaneIcon, XMarkIcon, ChatBubbleOvalLeftEllipsisIcon, ArrowPathIcon } from '@heroicons/react/24/solid';
import React, { useState, useRef, useEffect, FormEvent } from 'react';

interface Message {
    role: 'user' | 'model';
    text: string;
}

const ChatAssistant: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [chat, setChat] = useState<Chat | null>(null);

    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (isOpen && !chat) {
            try {
                // FIX: Initialize GoogleGenAI with a named apiKey parameter.
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                // FIX: Use 'gemini-2.5-flash' model for general text tasks.
                const newChat = ai.chats.create({
                    model: 'gemini-2.5-flash',
                    config: {
                        systemInstruction: 'You are a helpful assistant for Fineract, a microfinance management platform. Answer questions about clients, loans, savings, and reports. Be concise and helpful.',
                    },
                });
                setChat(newChat);
                if (messages.length === 0) {
                   setMessages([{ role: 'model', text: 'Hello! How can I help you with Fineract today?' }]);
                }
            } catch (e: any) {
                console.error("Failed to initialize chat:", e);
                setError("Could not initialize the chat assistant. Please check the API key.");
            }
        }
    }, [isOpen, chat, messages.length]);
    

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading || !chat) return;

        const userMessage: Message = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);
        setError(null);
        
        try {
            // FIX: Use sendMessageStream for a streaming chat response.
            const stream = await chat.sendMessageStream({ message: input });
            let modelResponse = '';
            setMessages(prev => [...prev, { role: 'model', text: '' }]); // Add empty model message
            
            // FIX: Iterate over the stream and update the message text.
            for await (const chunk of stream) {
                // FIX: Access the generated text directly from the 'text' property of the chunk.
                modelResponse += chunk.text;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1].text = modelResponse;
                    return newMessages;
                });
            }

        } catch (err: any) {
            console.error(err);
            setError('Sorry, something went wrong. Please try again.');
            setMessages(prev => [...prev, { role: 'model', text: 'Sorry, something went wrong. Please try again.' }]);
        } finally {
            setIsLoading(false);
        }
    };
    
    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-transform duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary z-50"
                aria-label="Open chat assistant"
            >
                <ChatBubbleOvalLeftEllipsisIcon className="h-8 w-8" />
            </button>
        );
    }

    return (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white dark:bg-dark-surface rounded-lg shadow-2xl flex flex-col z-50 border border-gray-200 dark:border-gray-700">
            <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-light-gray dark:bg-dark-bg rounded-t-lg">
                <h3 className="font-semibold text-dark-gray dark:text-dark-text">Fineract AI Assistant</h3>
                <button onClick={() => setIsOpen(false)} className="text-medium-gray hover:text-dark-gray dark:text-dark-text-secondary dark:hover:text-dark-text">
                    <XMarkIcon className="h-6 w-6" />
                </button>
            </header>
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700 text-dark-gray dark:text-dark-text'}`}>
                            <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                        </div>
                    </div>
                ))}
                 {isLoading && (
                    <div className="flex justify-start">
                         <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-2xl bg-gray-200 dark:bg-gray-700 text-dark-gray dark:text-dark-text">
                            <ArrowPathIcon className="h-5 w-5 animate-spin"/>
                        </div>
                    </div>
                 )}
                {error && <p className="text-sm text-accent text-center">{error}</p>}
                <div ref={messagesEndRef} />
            </div>
            <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask about clients, loans..."
                        className="w-full pl-3 pr-10 py-2 border border-gray-300 dark:border-gray-600 rounded-full shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white dark:bg-gray-800 dark:text-dark-text"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="absolute inset-y-0 right-0 flex items-center justify-center w-10 h-10 text-primary disabled:text-gray-400 dark:disabled:text-gray-500 hover:text-blue-700"
                    >
                        <PaperAirplaneIcon className="h-5 w-5" />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ChatAssistant;
