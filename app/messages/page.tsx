"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Search, ArrowLeft, Users, MessageCircle, Phone, Video } from "lucide-react"
import Link from "next/link"

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState(0)
  const [newMessage, setNewMessage] = useState("")

  const [conversations] = useState([
    {
      id: 1,
      name: "PowerFit Academia",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "Lembre-se do seu treino hoje às 18h!",
      time: "10:30",
      unread: 1,
      isGym: true,
    },
    {
      id: 2,
      name: "Maria Santos",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "Parabéns pelo recorde no supino! 💪",
      time: "09:15",
      unread: 0,
      isGym: false,
    },
    {
      id: 3,
      name: "Carlos Lima",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "Vamos treinar juntos amanhã?",
      time: "Ontem",
      unread: 2,
      isGym: false,
    },
    {
      id: 4,
      name: "Grupo - Desafio 30 Dias",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "Ana: Dia 23 concluído! 🔥",
      time: "Ontem",
      unread: 5,
      isGroup: true,
    },
  ])

  const [messages] = useState([
    {
      id: 1,
      sender: "PowerFit Academia",
      content: "Olá João! Como está seu progresso esta semana?",
      time: "10:00",
      isOwn: false,
      isGym: true,
    },
    {
      id: 2,
      sender: "Você",
      content: "Oi! Está indo muito bem, já fiz 4 treinos esta semana 💪",
      time: "10:15",
      isOwn: true,
      isGym: false,
    },
    {
      id: 3,
      sender: "PowerFit Academia",
      content: "Excelente! Lembre-se do seu treino hoje às 18h. Hoje é dia de pernas! 🦵",
      time: "10:30",
      isOwn: false,
      isGym: true,
    },
    {
      id: 4,
      sender: "Você",
      content: "Perfeito! Já estou me preparando. Obrigado pelo lembrete!",
      time: "10:32",
      isOwn: true,
      isGym: false,
    },
  ])

  const sendMessage = () => {
    if (newMessage.trim()) {
      // Aqui seria implementada a lógica para enviar a mensagem
      console.log("Enviando mensagem:", newMessage)
      setNewMessage("")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">Mensagens</h1>
            <p className="text-gray-600">Converse com a academia e outros membros</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          {/* Conversations List */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Conversas
                </CardTitle>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input placeholder="Buscar conversas..." className="pl-10" />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[450px]">
                <div className="space-y-1 p-4">
                  {conversations.map((conversation, index) => (
                    <div
                      key={conversation.id}
                      onClick={() => setSelectedChat(index)}
                      className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedChat === index ? "bg-blue-100 border border-blue-200" : "hover:bg-gray-50"
                      }`}
                    >
                      <div className="relative">
                        <Avatar>
                          <AvatarImage src={conversation.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {conversation.isGroup ? <Users className="h-4 w-4" /> : conversation.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        {conversation.isGym && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium truncate">{conversation.name}</h4>
                          <span className="text-xs text-gray-500">{conversation.time}</span>
                        </div>
                        <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                      </div>
                      {conversation.unread > 0 && (
                        <Badge className="bg-red-600 text-white min-w-[20px] h-5 text-xs">{conversation.unread}</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Chat Area */}
          <Card className="lg:col-span-2">
            {/* Chat Header */}
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={conversations[selectedChat]?.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {conversations[selectedChat]?.isGroup ? (
                        <Users className="h-4 w-4" />
                      ) : (
                        conversations[selectedChat]?.name[0]
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{conversations[selectedChat]?.name}</h3>
                    <p className="text-sm text-gray-600">
                      {conversations[selectedChat]?.isGym
                        ? "Academia"
                        : conversations[selectedChat]?.isGroup
                          ? "Grupo"
                          : "Online"}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Video className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            {/* Messages */}
            <CardContent className="p-0">
              <ScrollArea className="h-[400px] p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.isOwn ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[70%] ${message.isOwn ? "order-2" : "order-1"}`}>
                        <div
                          className={`p-3 rounded-lg ${
                            message.isOwn
                              ? "bg-blue-600 text-white"
                              : message.isGym
                                ? "bg-green-100 text-green-800 border border-green-200"
                                : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {!message.isOwn && <p className="text-xs font-medium mb-1 opacity-70">{message.sender}</p>}
                          <p className="text-sm">{message.content}</p>
                        </div>
                        <p className={`text-xs text-gray-500 mt-1 ${message.isOwn ? "text-right" : "text-left"}`}>
                          {message.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Message Input */}
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Digite sua mensagem..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        sendMessage()
                      }
                    }}
                    className="flex-1"
                  />
                  <Button onClick={sendMessage} className="bg-blue-600 hover:bg-blue-700" disabled={!newMessage.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
