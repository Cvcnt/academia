"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import {
  User,
  Settings,
  CreditCard,
  FileText,
  Camera,
  ArrowLeft,
  Trophy,
  Target,
  Calendar,
  Activity,
  Heart,
  Ruler,
} from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  const [user, setUser] = useState({
    name: "João Silva",
    email: "joao.silva@email.com",
    phone: "(11) 99999-9999",
    birthDate: "1990-05-15",
    avatar: "/placeholder.svg?height=100&width=100",
    level: 15,
    points: 2450,
    streak: 7,
    joinDate: "2023-01-15",
  })

  const [healthData, setHealthData] = useState({
    height: 175,
    weight: 80,
    bodyFat: 15,
    muscleMass: 68,
    goals: "Ganhar massa muscular e definição",
    medicalConditions: "Nenhuma",
    medications: "Nenhuma",
    allergies: "Nenhuma",
    emergencyContact: "Maria Silva - (11) 88888-8888",
  })

  const [paymentData] = useState({
    plan: "Premium",
    nextPayment: "2024-02-15",
    amount: "R$ 89,90",
    method: "Cartão de Crédito ****1234",
  })

  const [stats] = useState({
    totalWorkouts: 89,
    totalHours: 156,
    favoriteExercise: "Supino Reto",
    bestStreak: 12,
    achievements: 8,
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">Meu Perfil</h1>
            <p className="text-gray-600">Gerencie suas informações e configurações</p>
          </div>
        </div>

        {/* Profile Header */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <Avatar className="w-24 h-24">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="text-2xl">JS</AvatarFallback>
                </Avatar>
                <Button size="icon" className="absolute -bottom-2 -right-2 rounded-full w-8 h-8">
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold">{user.name}</h2>
                <p className="text-gray-600">{user.email}</p>
                <div className="flex items-center gap-4 mt-2">
                  <Badge className="bg-indigo-600">Level {user.level}</Badge>
                  <Badge variant="secondary">{user.points.toLocaleString()} pontos</Badge>
                  <Badge variant="outline">{user.streak} dias consecutivos</Badge>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">Membro desde</div>
                <div className="font-semibold">{new Date(user.joinDate).toLocaleDateString("pt-BR")}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="pt-4 text-center">
              <Activity className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <div className="text-2xl font-bold">{stats.totalWorkouts}</div>
              <div className="text-sm text-gray-600">Treinos</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 text-center">
              <Calendar className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <div className="text-2xl font-bold">{stats.totalHours}h</div>
              <div className="text-sm text-gray-600">Tempo Total</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 text-center">
              <Target className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <div className="text-2xl font-bold">{stats.bestStreak}</div>
              <div className="text-sm text-gray-600">Melhor Sequência</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 text-center">
              <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-600" />
              <div className="text-2xl font-bold">{stats.achievements}</div>
              <div className="text-sm text-gray-600">Conquistas</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 text-center">
              <Heart className="h-8 w-8 mx-auto mb-2 text-red-600" />
              <div className="text-lg font-bold">{stats.favoriteExercise}</div>
              <div className="text-sm text-gray-600">Favorito</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="personal" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Pessoal
            </TabsTrigger>
            <TabsTrigger value="health" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Anamnese
            </TabsTrigger>
            <TabsTrigger value="payment" className="flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Pagamento
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Configurações
            </TabsTrigger>
          </TabsList>

          {/* Personal Info Tab */}
          <TabsContent value="personal">
            <Card>
              <CardHeader>
                <CardTitle>Informações Pessoais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input id="name" value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={user.email}
                      onChange={(e) => setUser({ ...user, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      value={user.phone}
                      onChange={(e) => setUser({ ...user, phone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="birthDate">Data de Nascimento</Label>
                    <Input
                      id="birthDate"
                      type="date"
                      value={user.birthDate}
                      onChange={(e) => setUser({ ...user, birthDate: e.target.value })}
                    />
                  </div>
                </div>
                <Button className="bg-indigo-600 hover:bg-indigo-700">Salvar Alterações</Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Health/Anamnese Tab */}
          <TabsContent value="health">
            <div className="space-y-6">
              {/* Physical Data */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Ruler className="h-5 w-5" />
                    Dados Físicos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="height">Altura (cm)</Label>
                      <Input
                        id="height"
                        type="number"
                        value={healthData.height}
                        onChange={(e) => setHealthData({ ...healthData, height: Number.parseInt(e.target.value) || 0 })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="weight">Peso (kg)</Label>
                      <Input
                        id="weight"
                        type="number"
                        value={healthData.weight}
                        onChange={(e) => setHealthData({ ...healthData, weight: Number.parseInt(e.target.value) || 0 })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bodyFat">Gordura Corporal (%)</Label>
                      <Input
                        id="bodyFat"
                        type="number"
                        value={healthData.bodyFat}
                        onChange={(e) =>
                          setHealthData({ ...healthData, bodyFat: Number.parseInt(e.target.value) || 0 })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="muscleMass">Massa Muscular (kg)</Label>
                      <Input
                        id="muscleMass"
                        type="number"
                        value={healthData.muscleMass}
                        onChange={(e) =>
                          setHealthData({ ...healthData, muscleMass: Number.parseInt(e.target.value) || 0 })
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Medical Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5" />
                    Informações Médicas
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="goals">Objetivos</Label>
                    <Textarea
                      id="goals"
                      value={healthData.goals}
                      onChange={(e) => setHealthData({ ...healthData, goals: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="conditions">Condições Médicas</Label>
                      <Textarea
                        id="conditions"
                        value={healthData.medicalConditions}
                        onChange={(e) => setHealthData({ ...healthData, medicalConditions: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="medications">Medicamentos</Label>
                      <Textarea
                        id="medications"
                        value={healthData.medications}
                        onChange={(e) => setHealthData({ ...healthData, medications: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="allergies">Alergias</Label>
                      <Textarea
                        id="allergies"
                        value={healthData.allergies}
                        onChange={(e) => setHealthData({ ...healthData, allergies: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergency">Contato de Emergência</Label>
                      <Input
                        id="emergency"
                        value={healthData.emergencyContact}
                        onChange={(e) => setHealthData({ ...healthData, emergencyContact: e.target.value })}
                      />
                    </div>
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700">Salvar Anamnese</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Payment Tab */}
          <TabsContent value="payment">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Plano Atual</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <div>
                      <h3 className="text-xl font-bold text-purple-800">{paymentData.plan}</h3>
                      <p className="text-purple-600">Acesso completo a todas as funcionalidades</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-purple-800">{paymentData.amount}</div>
                      <div className="text-sm text-purple-600">por mês</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Informações de Pagamento</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-sm font-medium">Próximo Pagamento</Label>
                      <p className="text-lg">{new Date(paymentData.nextPayment).toLocaleDateString("pt-BR")}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Método de Pagamento</Label>
                      <p className="text-lg">{paymentData.method}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button variant="outline">Alterar Método</Button>
                    <Button variant="outline">Histórico de Pagamentos</Button>
                    <Button variant="destructive">Cancelar Plano</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Configurações do App</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-medium">Notificações Push</Label>
                      <p className="text-sm text-gray-600">Receber lembretes de treino</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-medium">Integração Strava</Label>
                      <p className="text-sm text-gray-600">Sincronizar atividades externas</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-medium">Perfil Público</Label>
                      <p className="text-sm text-gray-600">Permitir que outros vejam seu perfil</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-medium">Compartilhamento Automático</Label>
                      <p className="text-sm text-gray-600">Postar conquistas automaticamente</p>
                    </div>
                    <Switch />
                  </div>
                </div>
                <Button className="bg-indigo-600 hover:bg-indigo-700">Salvar Configurações</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
