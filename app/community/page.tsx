"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Heart,
  MessageCircle,
  Share,
  Camera,
  Trophy,
  Target,
  Users,
  ArrowLeft,
  Instagram,
  Plus,
  Search,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function CommunityPage() {
  const [posts] = useState([
    {
      id: 1,
      user: { name: "Maria Santos", avatar: "/placeholder.svg?height=40&width=40", level: 18 },
      content: "Acabei de bater meu recorde pessoal no supino! 💪 85kg x 8 reps",
      image: "/placeholder.svg?height=300&width=400",
      likes: 24,
      comments: 8,
      time: "2h atrás",
      points: 50,
    },
    {
      id: 2,
      user: { name: "Carlos Lima", avatar: "/placeholder.svg?height=40&width=40", level: 12 },
      content: "30 dias de treino consecutivos! Quem mais está no desafio? 🔥",
      likes: 18,
      comments: 12,
      time: "4h atrás",
      points: 100,
    },
    {
      id: 3,
      user: { name: "Ana Costa", avatar: "/placeholder.svg?height=40&width=40", level: 15 },
      content: "Treino de pernas hoje foi intenso! Agachamento livre 70kg 💥",
      image: "/placeholder.svg?height=300&width=400",
      likes: 31,
      comments: 6,
      time: "6h atrás",
      points: 75,
    },
  ])

  const [challenges] = useState([
    {
      id: 1,
      title: "30 Dias Consecutivos",
      description: "Treine por 30 dias seguidos",
      participants: 45,
      reward: 500,
      progress: 23,
      total: 30,
    },
    {
      id: 2,
      title: "10.000 Passos Diários",
      description: "Caminhe 10k passos por 7 dias",
      participants: 32,
      reward: 200,
      progress: 4,
      total: 7,
    },
    {
      id: 3,
      title: "Supino 100kg",
      description: "Alcance 100kg no supino reto",
      participants: 18,
      reward: 300,
      progress: 85,
      total: 100,
    },
  ])

  const [leaderboard] = useState([
    { name: "Maria Santos", points: 2890, level: 18, streak: 12 },
    { name: "Carlos Lima", points: 2650, level: 12, streak: 30 },
    { name: "João Silva", points: 2450, level: 15, streak: 7 },
    { name: "Ana Costa", points: 2200, level: 15, streak: 5 },
    { name: "Pedro Oliveira", points: 2100, level: 11, streak: 8 },
  ])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">Comunidade</h1>
            <p className="text-gray-600">Conecte-se e motive-se com outros atletas</p>
          </div>
          <Button className="bg-purple-600 hover:bg-purple-700">
            <Plus className="h-4 w-4 mr-2" />
            Nova Postagem
          </Button>
        </div>

        <Tabs defaultValue="feed" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="feed" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Feed
            </TabsTrigger>
            <TabsTrigger value="challenges" className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Desafios
            </TabsTrigger>
            <TabsTrigger value="ranking" className="flex items-center gap-2">
              <Trophy className="h-4 w-4" />
              Ranking
            </TabsTrigger>
          </TabsList>

          {/* Feed Tab */}
          <TabsContent value="feed" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Feed */}
              <div className="lg:col-span-2 space-y-6">
                {/* Create Post */}
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <Avatar>
                        <AvatarImage src="/placeholder.svg?height=40&width=40" />
                        <AvatarFallback>JS</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-4">
                        <Textarea placeholder="Compartilhe sua conquista ou motivação..." />
                        <div className="flex items-center justify-between">
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Camera className="h-4 w-4 mr-2" />
                              Foto
                            </Button>
                            <Button variant="outline" size="sm">
                              <Instagram className="h-4 w-4 mr-2" />
                              Instagram
                            </Button>
                          </div>
                          <Button className="bg-purple-600 hover:bg-purple-700">Publicar</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Posts */}
                {posts.map((post) => (
                  <Card key={post.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={post.user.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{post.user.name[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-semibold">{post.user.name}</h4>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <span>Level {post.user.level}</span>
                              <span>•</span>
                              <span>{post.time}</span>
                            </div>
                          </div>
                        </div>
                        <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                          +{post.points} pts
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p>{post.content}</p>
                      {post.image && (
                        <div className="rounded-lg overflow-hidden">
                          <Image
                            src={post.image || "/placeholder.svg"}
                            alt="Post image"
                            width={400}
                            height={300}
                            className="w-full h-64 object-cover"
                          />
                        </div>
                      )}
                      <div className="flex items-center gap-6 pt-2">
                        <Button variant="ghost" size="sm" className="flex items-center gap-2">
                          <Heart className="h-4 w-4" />
                          {post.likes}
                        </Button>
                        <Button variant="ghost" size="sm" className="flex items-center gap-2">
                          <MessageCircle className="h-4 w-4" />
                          {post.comments}
                        </Button>
                        <Button variant="ghost" size="sm" className="flex items-center gap-2">
                          <Share className="h-4 w-4" />
                          Compartilhar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Search */}
                <Card>
                  <CardContent className="pt-6">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input placeholder="Buscar pessoas..." className="pl-10" />
                    </div>
                  </CardContent>
                </Card>

                {/* Top Performers */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Top da Semana</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {leaderboard.slice(0, 3).map((user, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                              index === 0
                                ? "bg-yellow-500 text-white"
                                : index === 1
                                  ? "bg-gray-400 text-white"
                                  : "bg-orange-500 text-white"
                            }`}
                          >
                            {index + 1}
                          </div>
                          <Avatar className="w-8 h-8">
                            <AvatarFallback>{user.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{user.name}</p>
                            <p className="text-xs text-gray-600">{user.points} pts</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Active Challenges */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Desafios Ativos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {challenges.slice(0, 2).map((challenge) => (
                        <div key={challenge.id} className="p-3 border rounded-lg">
                          <h4 className="font-medium text-sm">{challenge.title}</h4>
                          <p className="text-xs text-gray-600 mb-2">{challenge.participants} participantes</p>
                          <div className="flex items-center justify-between text-xs">
                            <span>
                              {challenge.progress}/{challenge.total}
                            </span>
                            <Badge variant="secondary">+{challenge.reward}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Challenges Tab */}
          <TabsContent value="challenges" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {challenges.map((challenge) => (
                <Card key={challenge.id} className="border-2 border-orange-200">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{challenge.title}</CardTitle>
                      <Badge className="bg-orange-600">+{challenge.reward}</Badge>
                    </div>
                    <p className="text-sm text-gray-600">{challenge.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>{challenge.participants} participantes</span>
                      <span>
                        {challenge.progress}/{challenge.total}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-orange-600 h-2 rounded-full"
                        style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                      ></div>
                    </div>
                    <Button className="w-full bg-orange-600 hover:bg-orange-700">Participar</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Ranking Tab */}
          <TabsContent value="ranking" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  Ranking Geral da Academia
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leaderboard.map((user, index) => (
                    <div
                      key={index}
                      className={`flex items-center gap-4 p-4 rounded-lg ${
                        index < 3
                          ? "bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200"
                          : "bg-gray-50"
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          index === 0
                            ? "bg-yellow-500 text-white text-lg"
                            : index === 1
                              ? "bg-gray-400 text-white"
                              : index === 2
                                ? "bg-orange-500 text-white"
                                : "bg-gray-300 text-gray-700"
                        }`}
                      >
                        {index + 1}
                      </div>
                      <Avatar>
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="font-semibold">{user.name}</h4>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>Level {user.level}</span>
                          <span>•</span>
                          <span>{user.streak} dias consecutivos</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold">{user.points.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">pontos</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
