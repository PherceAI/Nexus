
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, GenerateContentResponse, Chat } from "@google/genai";
import { cn } from '@/lib/utils';
import { SendIcon, AiChipIcon, AlertTriangleIcon } from './Icons';

type MessageSender = 'usuario' | 'ia' | 'error';

interface Message {
  id: number;
  text: string;
  sender: MessageSender;
}

const ChatOrquestador: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Soy Nexus, tu Orquestador IA. ¿Cómo puedo asistirte con las operaciones del hotel?', sender: 'ia' },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<Chat | null>(null);

  useEffect(() => {
    if (process.env.API_KEY && !chatSessionRef.current) {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            chatSessionRef.current = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction: "Eres Nexus, el sistema operativo central de 'Hotelero Pro'. Tu función es orquestar las operaciones del hotel. Tienes acceso simulado a datos de ocupación, inventario y personal. Responde de manera concisa, profesional y ejecutiva. Si detectas un problema (ej. stock bajo), sugiere una acción inmediata. Mantén el tono de un asistente experto en gestión hotelera.",
                    temperature: 0.7,
                }
            });
        } catch (e) {
            console.error("Failed to initialize Gemini chat:", e);
        }
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const userText = inputValue.trim();
    if (!userText || isLoading) return;

    const newUserMessage: Message = { id: Date.now(), text: userText, sender: 'usuario' };
    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      if (!chatSessionRef.current) {
        if (process.env.API_KEY) {
             const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
             chatSessionRef.current = ai.chats.create({ model: 'gemini-2.5-flash' });
        } else {
             throw new Error("API Key no configurada.");
        }
      }

      const aiMessageId = Date.now() + 1;
      setMessages(prev => [...prev, { id: aiMessageId, text: '', sender: 'ia' }]);

      const result = await chatSessionRef.current.sendMessageStream({ message: userText });
      let accumulatedText = '';

      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        accumulatedText += c.text || '';
        setMessages(prev => prev.map(msg => msg.id === aiMessageId ? { ...msg, text: accumulatedText } : msg));
      }
    } catch (error) {
      setMessages(prev => prev.filter(m => !(m.sender === 'ia' && m.text === '')).concat({ id: Date.now(), text: `Error: ${error instanceof Error ? error.message : "Error."}`, sender: 'error' }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'usuario';
          const isIA = msg.sender === 'ia';
          const isError = msg.sender === 'error';

          return (
            <div key={msg.id} className={cn('flex items-end gap-3', isUser ? 'justify-end' : 'justify-start')}>
              {!isUser && (
                <div className={cn(
                  'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-sm',
                  isIA && 'bg-primary text-white',
                  isError && 'bg-red-100 text-red-600'
                )}>
                  {isIA && <AiChipIcon className="w-5 h-5" />}
                  {isError && <AlertTriangleIcon className="w-5 h-5" />}
                </div>
              )}
              <div
                className={cn(
                  'max-w-[85%] p-3.5 rounded-2xl text-sm font-medium leading-relaxed shadow-sm whitespace-pre-wrap',
                  isUser && 'bg-primary text-white rounded-br-sm',
                  isIA && 'bg-slate-50 text-slate-800 border border-slate-100 rounded-bl-sm',
                  isError && 'bg-red-50 text-red-900 border border-red-100 rounded-bl-sm'
                )}
              >
                {msg.text}
              </div>
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 bg-slate-50 border-t border-slate-200">
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Escribe a Nexus..."
            className="flex-1 px-4 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition placeholder:text-slate-400"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="w-12 h-12 flex items-center justify-center bg-primary text-white rounded-xl shadow-md hover:bg-primary-dark transition-all disabled:opacity-30"
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatOrquestador;





