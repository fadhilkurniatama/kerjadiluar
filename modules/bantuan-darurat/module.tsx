'use client';

import { FC, useState, useRef, useEffect } from 'react';
import { Phone, Users, Clock, Globe, AlertTriangle, MessageCircle, Ambulance, Scale, HardHat, FileX, ShieldAlert, Send, Bot } from 'lucide-react';
import { DUMMY_EMERGENCY_CONTACTS, EMERGENCY_STATS } from '../../hooks/bantuan-darurat/constant';
import { aiService } from '../../services/ai';

interface ChatMessage {
    id: string;
    type: 'user' | 'ai';
    message: string;
    timestamp: Date;
    options?: {
        label: string;
        action: () => void;
        icon?: any;
    }[];
}

export const BantuanDaruratModule: FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: '1',
            type: 'ai',
            message: 'Halo! Saya AI Assistant KerjaDiluar. Saya siap membantu Anda dalam situasi darurat. Silakan pilih jenis bantuan yang Anda butuhkan atau ketik pertanyaan Anda:',
            timestamp: new Date(),
        }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    // Scroll chat area (not page) to bottom
    const scrollToBottom = () => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    };

    // Auto scroll only chat area when messages change
    useEffect(() => {
        const timer = setTimeout(() => {
            scrollToBottom();
        }, 100);
        
        return () => clearTimeout(timer);
    }, [messages, isTyping]);

    const handleEmergencySelect = (contact: typeof DUMMY_EMERGENCY_CONTACTS[0]) => {
        // Add user message
        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            type: 'user',
            message: `Saya butuh bantuan untuk ${contact.type}`,
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMsg]);
        setIsTyping(true);

        // Simulate AI typing
        setTimeout(() => {
            const aiMsg: ChatMessage = {
                id: (Date.now() + 1).toString(),
                type: 'ai',
                message: `Baik, saya akan menghubungkan Anda dengan ${contact.csName} (${contact.specialization}). Silakan pilih cara menghubungi:`,
                timestamp: new Date(),
                options: [
                    {
                        label: `📞 Telepon: ${contact.phoneNumber}`,
                        action: () => window.location.href = `tel:${contact.phoneNumber}`,
                        icon: Phone,
                    },
                    {
                        label: '💬 Chat WhatsApp',
                        action: () => {
                            const message = encodeURIComponent(
                                `Halo ${contact.csName}, saya memerlukan bantuan darurat terkait ${contact.type}`
                            );
                            window.open(`https://wa.me/${contact.whatsappNumber}?text=${message}`, '_blank');
                        },
                        icon: MessageCircle,
                    }
                ]
            };
            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, 1000);
    };

    const handleSendMessage = async () => {
        if (!inputMessage.trim()) return;

        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            type: 'user',
            message: inputMessage,
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMsg]);
        setInputMessage('');
        setIsTyping(true);

        try {
            // Prepare conversation history for AI
            const conversationHistory = messages.map(msg => ({
                role: msg.type === 'user' ? 'user' as const : 'assistant' as const,
                content: msg.message,
            }));

            // Add current user message
            conversationHistory.push({
                role: 'user',
                content: inputMessage,
            });

            // Get AI response
            const aiResponse = await aiService.chat(conversationHistory);

            const aiMsg: ChatMessage = {
                id: (Date.now() + 1).toString(),
                type: 'ai',
                message: aiResponse,
                timestamp: new Date(),
            };
            
            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            console.error('Error getting AI response:', error);
            const errorMsg: ChatMessage = {
                id: (Date.now() + 1).toString(),
                type: 'ai',
                message: 'Maaf, terjadi kesalahan. Silakan coba lagi atau hubungi CS kami di +62 817-4481-7180',
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsTyping(false);
        }
    };

    const getStatIcon = (iconName: string) => {
        const iconMap: { [key: string]: any } = {
            'phone': Phone,
            'users': Users,
            'clock': Clock,
            'globe': Globe,
        };
        const IconComponent = iconMap[iconName] || Phone;
        return <IconComponent className="w-6 h-6" />;
    };

    return (
        <div className="min-h-screen bg-[#f5f3ee]">
            {/* ═══════════════════════════════════
                HERO SECTION — Bantuan Darurat
            ═══════════════════════════════════ */}
            <div 
                className="relative overflow-hidden bg-cover bg-center" 
                style={{ 
                    backgroundImage: 'url(/images/kerjadiluar/landingPage/career/career-background.png)' 
                }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-900/90 via-red-800/85 to-red-900/90" />

                {/* Content */}
                <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-14 lg:px-16 py-12 md:py-28">
                    <div className="text-center max-w-4xl mx-auto">
                        {/* Eyebrow Label */}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full text-sm font-semibold border border-white/40 bg-white/10 backdrop-blur-sm text-white">
                            <AlertTriangle className="w-4 h-4" /> 
                            Layanan Bantuan Darurat 24/7
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 uppercase tracking-tight">
                            Bantuan Darurat
                        </h1>

                        {/* Description */}
                        <p className="text-base md:text-[22px] md:leading-[32px] text-amber-300 max-w-2xl mx-auto font-bold mb-12 drop-shadow-md">
                            Kami siap membantu Anda dalam situasi darurat. Hubungi kami kapan saja, di mana saja.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                            {EMERGENCY_STATS.map((stat, index) => (
                                <div 
                                    key={index}
                                    className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
                                >
                                    <div className="flex justify-center mb-3">
                                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white">
                                            {getStatIcon(stat.icon)}
                                        </div>
                                    </div>
                                    <div className="text-3xl font-bold text-white mb-1">
                                        {stat.value}
                                    </div>
                                    <div className="text-sm text-white/80">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ═══════════════════════════════════
                AI CHATBOT INTERFACE
            ═══════════════════════════════════ */}
            <div className="max-w-[1440px] mx-auto px-4 md:px-14 lg:px-16 py-8 md:py-16">
                <div className="max-w-4xl mx-auto">
                    {/* Chat Container */}
                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
                        {/* Chat Header */}
                        <div className="bg-gradient-to-r from-red-600 to-red-700 p-6 text-white">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                                    <Bot className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold">AI Assistant - Bantuan Darurat</h3>
                                    <div className="flex items-center gap-2 text-sm text-white/90">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                        <span>Online 24/7</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Chat Messages */}
                        <div 
                            ref={chatContainerRef}
                            className="h-[400px] sm:h-[500px] overflow-y-auto p-4 sm:p-6 bg-gray-50"
                        >
                            <div className="space-y-4">
                                {messages.map((msg) => (
                                    <div key={msg.id}>
                                        {msg.type === 'ai' ? (
                                            // AI Message
                                            <div className="flex items-start gap-3">
                                                <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                                                    <Bot className="w-4 h-4 text-white" />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-md border border-gray-100 max-w-lg">
                                                        <p className="text-sm text-gray-700 leading-relaxed">
                                                            {msg.message}
                                                        </p>
                                                    </div>
                                                    {msg.options && (
                                                        <div className="mt-3 space-y-2">
                                                            {msg.options.map((option, idx) => (
                                                                <button
                                                                    key={idx}
                                                                    onClick={option.action}
                                                                    className="w-full flex items-center gap-3 bg-white hover:bg-red-50 border border-gray-200 hover:border-red-300 rounded-xl px-4 py-3 transition-all group shadow-sm"
                                                                >
                                                                    {option.icon && (
                                                                        <div className="w-8 h-8 bg-red-100 group-hover:bg-red-500 rounded-full flex items-center justify-center transition-colors">
                                                                            <option.icon className="w-4 h-4 text-red-600 group-hover:text-white transition-colors" />
                                                                        </div>
                                                                    )}
                                                                    <span className="text-sm font-semibold text-gray-900">
                                                                        {option.label}
                                                                    </span>
                                                                </button>
                                                            ))}
                                                        </div>
                                                    )}
                                                    <span className="text-xs text-gray-400 mt-1 block">
                                                        {msg.timestamp.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                            </div>
                                        ) : (
                                            // User Message
                                            <div className="flex justify-end">
                                                <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-lg shadow-md">
                                                    <p className="text-sm leading-relaxed">{msg.message}</p>
                                                    <span className="text-xs text-white/70 mt-1 block text-right">
                                                        {msg.timestamp.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}

                                {/* Typing Indicator */}
                                {isTyping && (
                                    <div className="flex items-start gap-3">
                                        <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center">
                                            <Bot className="w-4 h-4 text-white" />
                                        </div>
                                        <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-md border border-gray-100">
                                            <div className="flex gap-1">
                                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Auto scroll anchor - not used anymore */}
                            </div>
                        </div>

                        {/* Quick Actions - Emergency Categories */}
                        <div className="p-4 bg-white border-t border-gray-200">
                            <p className="text-xs text-gray-500 mb-3 font-semibold">Pilih Kategori Bantuan:</p>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                                {DUMMY_EMERGENCY_CONTACTS.map((contact) => {
                                    const getIcon = (iconName: string) => {
                                        const iconMap: { [key: string]: any } = {
                                            'ambulance': Ambulance,
                                            'scale': Scale,
                                            'hard-hat': HardHat,
                                            'file-x': FileX,
                                            'shield-alert': ShieldAlert,
                                        };
                                        return iconMap[iconName] || Phone;
                                    };
                                    const Icon = getIcon(contact.icon);

                                    return (
                                        <button
                                            key={contact.id}
                                            onClick={() => handleEmergencySelect(contact)}
                                            className="flex flex-col items-center gap-2 p-3 bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-300 rounded-xl transition-all group"
                                        >
                                            <div className="w-10 h-10 bg-red-100 group-hover:bg-red-500 rounded-full flex items-center justify-center transition-colors">
                                                <Icon className="w-5 h-5 text-red-600 group-hover:text-white transition-colors" />
                                            </div>
                                            <span className="text-xs font-semibold text-gray-700 text-center leading-tight">
                                                {contact.type}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Chat Input */}
                        <div className="p-4 bg-white border-t border-gray-200">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={inputMessage}
                                    onChange={(e) => setInputMessage(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                    placeholder="Ketik pesan Anda..."
                                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-500"
                                />
                                <button
                                    onClick={handleSendMessage}
                                    className="px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors flex items-center gap-2 font-semibold"
                                >
                                    <Send className="w-4 h-4" />
                                    <span className="hidden sm:inline">Kirim</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Important Notice */}
                <div className="mt-16 bg-gradient-to-r from-amber-50 to-amber-100 border-l-4 border-amber-500 rounded-lg p-6">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                            <AlertTriangle className="w-6 h-6 text-amber-600" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                Penting untuk Diketahui
                            </h3>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-600 font-bold">•</span>
                                    <span>Dalam situasi darurat yang mengancam jiwa, segera hubungi nomor darurat lokal (119 untuk medis, 110 untuk polisi di Jepang)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-600 font-bold">•</span>
                                    <span>Simpan nomor kontak darurat ini di ponsel Anda untuk akses cepat</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-600 font-bold">•</span>
                                    <span>Jika berada di luar jam operasional, gunakan WhatsApp untuk mengirim pesan darurat</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-600 font-bold">•</span>
                                    <span>Untuk bantuan non-darurat, silakan hubungi layanan konsultasi reguler kami</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
