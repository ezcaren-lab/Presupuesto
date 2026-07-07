import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Sparkles, CheckCircle2, AlertCircle, MessageSquare, ArrowDown, Mic, Camera, Paperclip, StopCircle, Trash2, Image as ImageIcon } from "lucide-react";
import { Transaction } from "../types";
import { cn } from "../lib/utils";

interface MessagePart {
  text?: string;
  inlineData?: {
    data: string;
    mimeType: string;
  };
}

interface Message {
  role: "user" | "assistant";
  content?: string;
  parts?: MessagePart[];
  isError?: boolean;
  isFunctionCall?: boolean;
}

interface AssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onRegisterTransaction: (transaction: Omit<Transaction, "id">) => void;
  userContext: {
    userName: string;
    availableBalance: number;
    currentDate: string;
  };
}

export default function AssistantDrawer({ isOpen, onClose, onRegisterTransaction, userContext }: AssistantDrawerProps) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: `¡Hola${userContext.userName ? ` ${userContext.userName}` : ""}! Soy tu asistente financiero. Puedo ayudarte a registrar tus gastos por texto, voz o fotos de tus recibos.` }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{ data: string; mimeType: string; name: string } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64 = (reader.result as string).split(",")[1];
        resolve(base64);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const base64 = await fileToBase64(file);
      setSelectedFile({
        data: base64,
        mimeType: file.type,
        name: file.name
      });
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      const chunks: Blob[] = [];

      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunks, { type: "audio/webm" });
        const file = new File([blob], "recording.webm", { type: "audio/webm" });
        const base64 = await fileToBase64(file);
        setSelectedFile({
          data: base64,
          mimeType: "audio/webm",
          name: "Nota de voz"
        });
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("No se pudo acceder al micrófono.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSend = async () => {
    if ((!input.trim() && !selectedFile) || isLoading) return;

    const parts: MessagePart[] = [];
    if (input.trim()) parts.push({ text: input });
    if (selectedFile) {
      parts.push({ 
        inlineData: { 
          data: selectedFile.data, 
          mimeType: selectedFile.mimeType 
        } 
      });
    }

    const userMessage: Message = { 
      role: "user", 
      parts,
      content: input // Keep for legacy display if needed, but parts is primary
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setSelectedFile(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          messages: [...messages, userMessage].map(m => ({
            role: m.role,
            parts: m.parts || [{ text: m.content }]
          })),
          userContext
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessages(prev => [...prev, { 
          role: "assistant", 
          content: data.error || "Ocurrió un error inesperado.", 
          isError: true 
        }]);
        return;
      }

      if (data.text) {
        setMessages(prev => [...prev, { role: "assistant", content: data.text }]);
      }

      if (data.functionCalls && data.functionCalls.length > 0) {
        for (const call of data.functionCalls) {
          if (call.name === "registerExpense") {
            const { amount, date, description, category } = call.args;
            
            // Map category to icon
            let icon = "Utensils";
            const catLower = category.toLowerCase();
            if (catLower.includes("transporte") || catLower.includes("bus")) icon = "Bus";
            else if (catLower.includes("servicio") || catLower.includes("luz") || catLower.includes("agua")) icon = "Zap";
            else if (catLower.includes("compra") || catLower.includes("shopping")) icon = "ShoppingBag";
            else if (catLower.includes("cine") || catLower.includes("peli") || catLower.includes("entretenimiento")) icon = "Film";

            onRegisterTransaction({
              amount,
              date,
              description,
              category,
              type: "expense",
              icon,
              time: new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" }),
            });

            setMessages(prev => [...prev, { 
              role: "assistant", 
              content: `✅ Gasto de $${new Intl.NumberFormat("es-CO").format(amount)} registrado: ${description}`,
              isFunctionCall: true
            }]);
          }
        }
      }
    } catch (err: any) {
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: "Error de conexión con el servidor. Por favor intenta de nuevo.", 
        isError: true 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex justify-end">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-[#70AE35] text-white">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-black text-lg leading-none">Asistente IA</h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 mt-1">Smarter Budgeting</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Chat Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-gray-50/50"
            >
              {messages.map((m, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex flex-col max-w-[85%]",
                    m.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div className={cn(
                    "p-4 rounded-2xl text-sm font-bold shadow-sm overflow-hidden",
                    m.role === "user" 
                      ? "bg-[#70AE35] text-white rounded-tr-none" 
                      : m.isError 
                        ? "bg-red-50 text-red-600 border border-red-100 rounded-tl-none"
                        : m.isFunctionCall
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-tl-none"
                          : "bg-white text-gray-800 border border-gray-100 rounded-tl-none"
                  )}>
                    {m.isError && <AlertCircle className="w-4 h-4 mb-1 inline-block mr-2" />}
                    {m.isFunctionCall && <CheckCircle2 className="w-4 h-4 mb-1 inline-block mr-2" />}
                    
                    {m.parts ? (
                      <div className="space-y-2">
                        {m.parts.map((p, pi) => {
                          if (p.text) return <p key={pi}>{p.text}</p>;
                          if (p.inlineData) {
                            if (p.inlineData.mimeType.startsWith("image/")) {
                              return (
                                <img 
                                  key={pi} 
                                  src={`data:${p.inlineData.mimeType};base64,${p.inlineData.data}`} 
                                  alt="User attachment"
                                  className="rounded-lg max-w-full h-auto border border-white/20"
                                />
                              );
                            }
                            if (p.inlineData.mimeType.startsWith("audio/")) {
                              return (
                                <div key={pi} className="flex items-center space-x-2 bg-white/20 p-2 rounded-lg">
                                  <Mic className="w-4 h-4" />
                                  <span className="text-xs">Audio enviado</span>
                                </div>
                              );
                            }
                          }
                          return null;
                        })}
                      </div>
                    ) : (
                      m.content
                    )}
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-tighter">
                    {m.role === "user" ? "Tú" : "Asistente"}
                  </span>
                </motion.div>
              ))}
              
              {isLoading && (
                <div className="flex flex-col items-start max-w-[85%]">
                  <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex space-x-1.5">
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="w-1.5 h-1.5 bg-gray-300 rounded-full" 
                    />
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                      className="w-1.5 h-1.5 bg-gray-300 rounded-full" 
                    />
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                      className="w-1.5 h-1.5 bg-gray-300 rounded-full" 
                    />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-tighter">Escribiendo...</span>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-gray-100 bg-white">
              {selectedFile && (
                <div className="mb-4 flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <div className="flex items-center space-x-3">
                    {selectedFile.mimeType.startsWith("image/") ? (
                      <ImageIcon className="w-5 h-5 text-purple-500" />
                    ) : (
                      <Mic className="w-5 h-5 text-blue-500" />
                    )}
                    <span className="text-xs font-bold text-gray-600 truncate max-w-[200px]">{selectedFile.name}</span>
                  </div>
                  <button onClick={() => setSelectedFile(null)} className="text-gray-400 hover:text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="flex items-center space-x-2">
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*,audio/*"
                  className="hidden"
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-10 h-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center hover:bg-gray-100 transition-all"
                  title="Subir imagen o audio"
                >
                  <Paperclip className="w-5 h-5" />
                </button>

                <div className="flex-1 flex items-center space-x-2 bg-gray-50 p-2 rounded-2xl border border-gray-100 focus-within:ring-2 focus-within:ring-[#70AE35]/20 focus-within:border-[#70AE35] transition-all">
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder={isRecording ? "Grabando..." : "Escribe un gasto..."}
                    className="flex-1 bg-transparent border-none focus:outline-none px-3 text-sm font-bold text-gray-800"
                    disabled={isRecording}
                  />
                  
                  {isRecording ? (
                    <button 
                      onClick={stopRecording}
                      className="w-10 h-10 bg-red-500 text-white rounded-xl flex items-center justify-center animate-pulse"
                    >
                      <StopCircle className="w-5 h-5" />
                    </button>
                  ) : (
                    <button 
                      onClick={startRecording}
                      className="w-10 h-10 bg-gray-100 text-gray-500 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-all"
                    >
                      <Mic className="w-5 h-5" />
                    </button>
                  ) }

                  <button 
                    onClick={handleSend}
                    disabled={(!input.trim() && !selectedFile) || isLoading || isRecording}
                    className="w-10 h-10 bg-[#70AE35] text-white rounded-xl flex items-center justify-center hover:opacity-90 active:scale-95 transition-all disabled:opacity-30"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <p className="text-[10px] font-bold text-gray-400 text-center mt-4 uppercase tracking-widest">
                AI powered by Google Gemini
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
