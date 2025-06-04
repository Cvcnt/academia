"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Trophy, Target, Users, MessageCircle, Calendar, TrendingUp, Award, Flame, Activity } from "lucide-react"
import Link from "next/link"

export default function Dashboard() {
  const [user] = useState({
    name: "João Silva",
    avatar: "/placeholder.svg?height=40&width=40",
    level: 15,
    points: 2450,
    streak: 7,
    gym: "PowerFit Academia",
  })

  const [stats] = useState({
    workoutsThisWeek: 4,
    totalWorkouts: 89,
    currentStreak: 7,
    bestStreak: 12,
    ranking: 3,
  })

  const [recentActivities] = useState([
    { id: 1, type: "workout", description: "Treino de Peito e Tríceps", points: 50, time: "2h atrás" },
    { id: 2, type: "challenge", description: "Desafio 30 dias concluído", points: 100, time: "1 dia atrás" },
    { id: 3, type: "social", description: "Foto postada no feed", points: 10, time: "2 dias atrás" },
    { id: 4, type: "external", description: "Corrida no Strava - 5km", points: 75, time: "3 dias atrás" },
  ])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">{user.gym}</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="flex items-center gap-1">
              <Flame className="h-4 w-4 text-orange-500" />
              {user.streak} dias
            </Badge>
            <Avatar>
              <AvatarImage src={user.avatar || "/placeholder.svg"} />
              <AvatarFallback>JS</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pontos Totais</CardTitle>
              <Trophy className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{user.points.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Level {user.level}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ranking</CardTitle>
              <Award className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">#{stats.ranking}</div>
              <p className="text-xs text-muted-foreground">na academia</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Treinos</CardTitle>
              <Activity className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.workoutsThisWeek}/5</div>
              <p className="text-xs text-muted-foreground">esta semana</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sequência</CardTitle>
              <Flame className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.currentStreak}</div>
              <p className="text-xs text-muted-foreground">dias consecutivos</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Progresso Semanal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Meta de Treinos</span>
                      <span>{stats.workoutsThisWeek}/5</span>
                    </div>
                    <Progress value={(stats.workoutsThisWeek / 5) * 100} />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Próximo Level</span>
                      <span>2450/2500 pts</span>
                    </div>
                    <Progress value={98} />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Ações Rápidas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Link href="/workout">
                    <Button className="w-full h-20 flex flex-col gap-2">
                      <Activity className="h-6 w-6" />
                      <span className="text-xs">Iniciar Treino</span>
                    </Button>
                  </Link>
                  <Link href="/community">
                    <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                      <Users className="h-6 w-6" />
                      <span className="text-xs">Comunidade</span>
                    </Button>
                  </Link>
                  <Link href="/messages">
                    <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                      <MessageCircle className="h-6 w-6" />
                      <span className="text-xs">Mensagens</span>
                    </Button>
                  </Link>
                  <Link href="/profile">
                    <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                      <Calendar className="h-6 w-6" />
                      <span className="text-xs">Meu Perfil</span>
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Atividade Recente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          activity.type === "workout"
                            ? "bg-green-500"
                            : activity.type === "challenge"
                              ? "bg-purple-500"
                              : activity.type === "social"
                                ? "bg-blue-500"
                                : "bg-orange-500"
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{activity.description}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        +{activity.points}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Leaderboard Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  Top 5 da Semana
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Maria Santos", points: 2890, position: 1 },
                    { name: "Carlos Lima", points: 2650, position: 2 },
                    { name: "João Silva", points: 2450, position: 3 },
                    { name: "Ana Costa", points: 2200, position: 4 },
                    { name: "Pedro Oliveira", points: 2100, position: 5 },
                  ].map((user, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          user.position === 1
                            ? "bg-yellow-500 text-white"
                            : user.position === 2
                              ? "bg-gray-400 text-white"
                              : user.position === 3
                                ? "bg-orange-500 text-white"
                                : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {user.position}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{user.name}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {user.points}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
