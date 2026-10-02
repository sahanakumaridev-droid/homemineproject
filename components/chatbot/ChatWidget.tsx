'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { RobotAvatar } from './RobotAvatar';

type Message = { from: 'bot' | 'user'; text: string };

const WELCOME =
  "Hi! I'm the HomeMine assistant. Ask me anything about selling your home — our 1.5% listing fee, how it works, or getting started. You can type or tap the mic to talk.";

const QUICK_REPLIES = [
  '💰 How much can I save?',
  '🏠 How do I list my home?',
  '📞 Speak with a professional',
];

// Lightweight seller-focused response engine (rule-based, runs fully in-browser).
function getBotResponse(input: string): string {
  const q = input.toLowerCase();

  if (/(save|saving|commission|fee|cost|1\.5|how much|cheap|price to sell)/.test(q)) {
    return 'With HomeMine you pay a 1.5% listing fee instead of the usual 3% — about half. On a $500,000 home that\'s roughly $7,500 back in your pocket at closing. Try the savings calculator on our home page to see your number.';
  }
  if (/(how.*work|process|step|start|list my|sell my home|get started|begin)/.test(q)) {
    return 'It\'s simple: enter your address on the home page, confirm a few home facts, set your price, and we\'ll match you with a top local agent — free, no obligation. Want me to take you there? Tap "List your home".';
  }
  if (/(value|worth|estimate|how much is my|appraisal|avm)/.test(q)) {
    return 'You can set your own estimated value when you start a listing — a rough number is fine, you can change it anytime. Start from the home page and we\'ll pin your property on the map.';
  }
  if (/(agent|professional|talk|call|phone|human|contact|representative)/.test(q)) {
    return 'Happy to connect you with a professional. Start a listing from the home page and our team reaches out, or call us — we typically reply instantly.';
  }
  if (/(timeline|how long|fast|when|time to sell)/.test(q)) {
    return 'Many HomeMine sellers move about twice as fast as the market average. When you list, you can tell us your timeline — ASAP through 12+ months — and we\'ll prioritize accordingly.';
  }
  if (/(area|location|where|state|city|available)/.test(q)) {
    return 'We work with sellers across the U.S. Just enter your address, city, or ZIP on the home page and we\'ll pinpoint your property and find local agents.';
  }
  if (/(hi|hello|hey|good (morning|afternoon|evening))/.test(q)) {
    return 'Hello! 👋 How can I help you sell your home today? You can ask about savings, how it works, or getting started.';
  }
  if (/(thank|thanks|great|awesome|cool)/.test(q)) {
    return 'You\'re welcome! Whenever you\'re ready, start your listing from the home page and I\'ll be right here if you have more questions.';
  }
  return 'I can help with how HomeMine works, how much you\'ll save with our 1.5% listing fee, your timeline, and getting started. What would you like to know?';
}

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ from: 'bot', text: WELCOME }]);
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  const recognitionRef = useRef<any>(null);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Notification prompt after 15s.
  useEffect(() => {
    const timer = setTimeout(() => setShowPrompt(true), 15000);
    return () => clearTimeout(timer);
  }, []);

  // Detect Web Speech API support + load the best available English voice.
  useEffect(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const synth = typeof window.speechSynthesis !== 'undefined' ? window.speechSynthesis : null;
    setSpeechSupported(!!SR && !!synth);
    if (!synth) return;

    // Prefer high-quality/natural en-US voices for clarity.
    const pickVoice = () => {
      const voices = synth.getVoices();
      if (!voices.length) return;
      const byName = [
        'Google US English',
        'Microsoft Aria Online (Natural) - English (United States)',
        'Microsoft Jenny Online (Natural) - English (United States)',
        'Microsoft Guy Online (Natural) - English (United States)',
        'Samantha',
      ];
      const exact = byName.map((n) => voices.find((v) => v.name === n)).find(Boolean);
      voiceRef.current =
        exact ||
        voices.find((v) => /en[-_]US/i.test(v.lang) && /natural|google|samantha|aria|jenny/i.test(v.name)) ||
        voices.find((v) => /en[-_]US/i.test(v.lang)) ||
        voices.find((v) => /^en/i.test(v.lang)) ||
        null;
    };

    pickVoice();
    synth.onvoiceschanged = pickVoice;
    return () => {
      synth.onvoiceschanged = null;
    };
  }, []);

  // Auto-scroll to newest message.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const speak = useCallback(
    (text: string) => {
      if (!voiceOn || typeof window.speechSynthesis === 'undefined') return;
      const synth = window.speechSynthesis;
      synth.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      if (voiceRef.current) {
        utter.voice = voiceRef.current;
        utter.lang = voiceRef.current.lang;
      } else {
        utter.lang = 'en-US';
      }
      utter.rate = 0.95; // slightly slower = clearer
      utter.pitch = 1.0;
      utter.volume = 1; // full volume = bolder
      utter.onstart = () => setSpeaking(true);
      utter.onend = () => setSpeaking(false);
      utter.onerror = () => setSpeaking(false);
      synth.speak(utter);
    },
    [voiceOn]
  );

  const send = useCallback(
    (text: string) => {
      const clean = text.trim();
      if (!clean) return;
      setInput('');
      setMessages((prev) => [...prev, { from: 'user', text: clean }]);
      // Small delay so the reply feels conversational.
      setTimeout(() => {
        const reply = getBotResponse(clean);
        setMessages((prev) => [...prev, { from: 'bot', text: reply }]);
        speak(reply);
      }, 400);
    },
    [speak]
  );

  const toggleMic = useCallback(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const recognition = new SR();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      send(transcript);
    };
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    recognitionRef.current = recognition;
    setListening(true);
    // Speaking implies the user wants to hear replies too.
    setVoiceOn(true);
    recognition.start();
  }, [listening, send]);

  // Stop speech/recognition when the window closes.
  useEffect(() => {
    if (!isOpen) {
      recognitionRef.current?.stop?.();
      window.speechSynthesis?.cancel?.();
      setListening(false);
      setSpeaking(false);
    }
  }, [isOpen]);

  return (
    <>
      {/* Launcher */}
      <button onClick={() => setIsOpen(!isOpen)} className="fixed bottom-24 right-4 z-50 group" aria-label="Open chat">
        {isOpen ? (
          <div className="w-11 h-11 bg-neutral-800 hover:bg-neutral-900 rounded-full shadow-xl flex items-center justify-center transition-transform hover:scale-105">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        ) : (
          <div className="relative">
            <div className="w-11 h-11 rounded-full shadow-xl transition-transform hover:scale-105 border-2 border-white overflow-hidden">
              <RobotAvatar size="md" />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
            {showPrompt && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent-500 rounded-full flex items-center justify-center text-white text-[9px] font-bold">
                1
              </div>
            )}
          </div>
        )}
      </button>

      {/* Prompt bubble */}
      {showPrompt && !isOpen && (
        <div className="fixed bottom-[9.5rem] right-4 z-40 bg-white rounded-xl shadow-xl p-3 max-w-[240px] animate-fade-in border border-neutral-200">
          <button
            onClick={() => setShowPrompt(false)}
            className="absolute top-1.5 right-1.5 text-neutral-400 hover:text-neutral-600 w-5 h-5 flex items-center justify-center rounded-full hover:bg-neutral-100 text-sm"
          >
            ×
          </button>
          <div className="flex gap-2.5">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 rounded-full overflow-hidden">
                <RobotAvatar size="sm" />
              </div>
            </div>
            <div className="flex-1 pr-3">
              <p className="font-semibold text-neutral-900 text-xs mb-0.5">
                <span className="font-inter font-bold">HomeMine</span> Assistant
              </p>
              <p className="text-xs text-neutral-600 leading-snug">Need help selling? Ask me anything.</p>
            </div>
          </div>
        </div>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-20 right-5 z-40 bg-white rounded-2xl shadow-2xl w-80 md:w-96 h-[480px] flex flex-col animate-fade-in border border-neutral-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-4 rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 border-white/30">
                <RobotAvatar size="md" speaking={speaking} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">
                  <span className="font-inter font-bold">HomeMine</span> Assistant
                </h3>
                <div className="flex items-center gap-1 text-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-primary-100">
                    {speaking ? 'Speaking…' : listening ? 'Listening…' : 'Online • Voice ready'}
                  </span>
                </div>
              </div>
              {/* Voice toggle */}
              {speechSupported && (
                <button
                  onClick={() => {
                    if (voiceOn) window.speechSynthesis?.cancel?.();
                    setVoiceOn((v) => !v);
                  }}
                  title={voiceOn ? 'Voice replies on' : 'Voice replies off'}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                    voiceOn ? 'bg-white text-primary-700' : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  {voiceOn ? (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 8.5a5 5 0 010 7M19 5a9 9 0 010 14" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M23 9l-6 6M17 9l6 6" />
                    </svg>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-neutral-50 space-y-4">
            {messages.map((m, i) =>
              m.from === 'bot' ? (
                <div key={i} className="flex gap-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                    <RobotAvatar size="sm" speaking={speaking && i === messages.length - 1} />
                  </div>
                  <div className="flex-1">
                    <div className="bg-white rounded-2xl rounded-tl-none p-3 shadow-sm">
                      <p className="text-sm text-neutral-800">{m.text}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div key={i} className="flex justify-end">
                  <div className="bg-primary-600 text-white rounded-2xl rounded-br-none p-3 shadow-sm max-w-[85%]">
                    <p className="text-sm">{m.text}</p>
                  </div>
                </div>
              )
            )}

            {/* Quick replies (only before the user has said anything) */}
            {messages.length === 1 && (
              <div className="space-y-2 ml-10">
                {QUICK_REPLIES.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q.replace(/^[^\w]+\s*/, ''))}
                    className="w-full text-left px-4 py-3 bg-white hover:bg-primary-50 border border-primary-200 rounded-xl text-sm font-medium text-primary-700 transition-all hover:shadow-md"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t bg-white rounded-b-2xl">
            <div className="flex gap-2 items-center">
              {/* Mic */}
              {speechSupported && (
                <button
                  onClick={toggleMic}
                  title={listening ? 'Stop listening' : 'Speak'}
                  className={`flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition ${
                    listening
                      ? 'bg-red-500 text-white animate-pulse'
                      : 'bg-primary-50 text-primary-600 hover:bg-primary-100'
                  }`}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <rect x="9" y="3" width="6" height="11" rx="3" />
                    <path strokeLinecap="round" d="M5 11a7 7 0 0014 0M12 18v3" />
                  </svg>
                </button>
              )}
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send(input)}
                placeholder={listening ? 'Listening…' : 'Type or tap the mic…'}
                className="flex-1 min-w-0 px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
              />
              <button
                onClick={() => send(input)}
                className="flex-shrink-0 bg-primary-600 text-white p-3 rounded-xl hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
                aria-label="Send"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
            <p className="text-xs text-neutral-500 mt-2 text-center">
              {speechSupported ? 'Voice & chat • ' : ''}Powered by{' '}
              <span className="font-inter font-semibold">HomeMine</span>
            </p>
          </div>
        </div>
      )}
    </>
  );
};
