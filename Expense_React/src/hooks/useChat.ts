import { useState } from "react"
import api from "../api/axios"

export interface ChatMessage {
  id: number
  role: "user" | "assistant"
  content: string           
}

export const useChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      content: "Hello! Ask me anything about your expenses!"
    }
  ])
  const [isLoading, setIsLoading] = useState(false)

  const sendMessage = async (query: string) => {
    const userMessage: ChatMessage = {
      id: Date.now(),
      role: "user",
      content: query
    }
    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    try {
      const response = await api.get('/expense/getExpensebyQuery', {
        params: { query }
      })

      const assistantMessage: ChatMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: response.data 
      }
      setMessages(prev => [...prev, assistantMessage])

    } catch (error) {
      const errorMessage: ChatMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: "Sorry, I couldn't process your request. Try again!"
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return { messages, isLoading, sendMessage }
}