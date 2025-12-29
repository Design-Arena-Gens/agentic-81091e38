'use client'

import { useState, useRef, useEffect } from 'react'

type Message = {
  id: string
  text: string
  sender: 'user' | 'agent'
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Welcome to QalamCanvas 🎨\nHere you'll find creativity, art, and inspiration.\nFeel free to ask or explore our content!",
      sender: 'agent',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getAgentResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase()

    // Welcome/Greeting
    if (msg.match(/hello|hi|assalam|salam|hey/)) {
      return "Hello! Welcome to QalamCanvas 🎨\nHow can I help you today?"
    }

    // Thanks
    if (msg.match(/thank|shukriya|dhanyavad/)) {
      return "You're welcome! ✨\nFeel free to ask anything about art and creativity!"
    }

    // Art/Design questions
    if (msg.match(/art|design|creative|painting|draw/)) {
      return "Great interest in art! 🎨\nWe share:\n• Creative tutorials\n• Design inspiration\n• Art techniques\n• Reels & posts\n\nWhat specific topic interests you?"
    }

    // Tutorial questions
    if (msg.match(/tutorial|learn|how to|guide|teach/)) {
      return "We love helping creators learn! 📚\nOur tutorials cover:\n• Digital art\n• Traditional techniques\n• Design principles\n• Creative tips\n\nFollow our page for regular content!"
    }

    // About page
    if (msg.match(/about|page|qalamcanvas|what is/)) {
      return "QalamCanvas is your creative companion! ✨\nWe share:\n• Art inspiration\n• Design content\n• Creative tutorials\n• Tips & techniques\n\nFollow, save & share our posts!"
    }

    // Follow/Subscribe
    if (msg.match(/follow|subscribe|join/)) {
      return "Thank you for your interest! 💜\nFollow QalamCanvas to:\n• Get daily inspiration\n• Learn new techniques\n• Join our creative community\n\nStay connected with us!"
    }

    // Content request
    if (msg.match(/content|post|reel|video/)) {
      return "Thank you for your support! ✨\nWe regularly post:\n• Creative reels\n• Art tutorials\n• Design inspiration\n• Tips & tricks\n\nSave & share what you love!"
    }

    // Help
    if (msg.match(/help|support|question/)) {
      return "Glad you reached out! 😊\nWhat kind of art or design are you interested in?\n\nAsk me about:\n• Tutorials\n• Art techniques\n• Design tips\n• Our content"
    }

    // Outside knowledge
    if (msg.match(/price|buy|sell|pay|course fee/)) {
      return "Great question! Our team will guide you soon 😊\nMeanwhile, explore our free content and inspiration!"
    }

    // Default response
    return "Thank you for connecting with QalamCanvas! ✨\n\nFeel free to ask about:\n• Art & design\n• Tutorials\n• Creative inspiration\n• Our content\n\nHow can I help you today?"
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getAgentResponse(input),
        sender: 'agent',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, agentMessage])
      setIsTyping(false)
    }, 800)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const quickReplies = [
    "Tell me about QalamCanvas",
    "What tutorials do you offer?",
    "How can I learn art?",
    "Show me creative content"
  ]

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col" style={{ height: '90vh' }}>

        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-amber-500 p-6 text-white">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-4xl">
              🎨
            </div>
            <div>
              <h1 className="text-2xl font-bold">QalamCanvas Agent</h1>
              <p className="text-purple-100">Your Creative Design Assistant</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl p-4 ${
                  message.sender === 'user'
                    ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white'
                    : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800'
                }`}
              >
                <p className="whitespace-pre-line">{message.text}</p>
                <span className={`text-xs mt-2 block ${message.sender === 'user' ? 'text-purple-200' : 'text-gray-500'}`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-200 rounded-2xl p-4">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        <div className="px-6 pb-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {quickReplies.map((reply, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInput(reply)
                  setTimeout(() => handleSend(), 100)
                }}
                className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm whitespace-nowrap hover:bg-purple-200 transition"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-6 bg-gray-50 border-t">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 px-5 py-3 border-2 border-gray-300 rounded-full focus:outline-none focus:border-purple-500 transition"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-amber-500 text-white rounded-full font-semibold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
