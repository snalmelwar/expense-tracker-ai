import { useState, useRef, useEffect } from "react"
import { useChat } from "../../hooks/useChat"

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const { messages, isLoading, sendMessage } = useChat()
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return
    const query = input
    setInput("")
    await sendMessage(query)
  }
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {isOpen && (
        <div className="bg-black rounded-xl shadow-2xl w-80 h-96 flex flex-col overflow-hidden border border-gray-200">

          {/* Header */}
          <div className="bg-blue-500 px-4 py-3 flex items-center justify-between">
            <h3 className="text-white font-semibold">Expense Assistant</h3>

          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={msg.role === "user" ? "flex justify-end" : "flex justify-start"}
              >
                <div className={`px-3 py-2 rounded-lg text-sm max-w-[80%] ${
                  msg.role === "user"
                    ? "bg-blue-500 text-white rounded-br-none"
                    : "bg-gray-100 text-gray-800 rounded-bl-none"
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Loading bubble */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-500 px-3 py-2 rounded-lg text-sm">
                  Thinking...
                </div>
              </div>
            )}

            {/* Auto scroll target */}
            <div ref={bottomRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if(e.key === 'Enter') handleSend() }}
              placeholder="Ask about your expenses..."
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white px-3 py-2 rounded-lg text-sm transition"
            >
              Send
            </button>
          </div>

        </div>
      )}
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="bg-blue-500 hover:bg-blue-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl transition"
      >
        {isOpen ? "✕" : "💬"}
      </button>

    </div>
    )
    }

export default ChatBot
