"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RotateCcw, Plus, Minus, CheckCircle, Timer, Dumbbell, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function WorkoutPage() {
  const [currentExercise, setCurrentExercise] = useState(0)
  const [isResting, setIsResting] = useState(false)
  const [restTime, setRestTime] = useState(60)
  const [restTimer, setRestTimer] = useState(0)
  const [reps, setReps] = useState(0)
  const [sets, setSets] = useState(0)
  const [completedSets, setCompletedSets] = useState([])

  const [workout] = useState({
    name: "Treino A - Peito e Tríceps",
    exercises: [
      {
        name: "Supino Reto",
        sets: 4,
        reps: "8-12",
        rest: 90,
        weight: "80kg",
        instructions: "Mantenha os pés firmes no chão e controle a descida da barra",
      },
      {
        name: "Supino Inclinado",
        sets: 3,
        reps: "10-12",
        rest: 90,
        weight: "70kg",
        instructions: "Inclinação de 30-45 graus, foque na contração do peitoral superior",
      },
      {
        name: "Crucifixo",
        sets: 3,
        reps: "12-15",
        rest: 60,
        weight: "25kg",
        instructions: "Movimento amplo, sinta o alongamento do peitoral",
      },
      {
        name: "Tríceps Testa",
        sets: 3,
        reps: "10-12",
        rest: 60,
        weight: "30kg",
        instructions: "Mantenha os cotovelos fixos, movimento apenas do antebraço",
      },
    ],
  })

  useEffect(() => {
    let interval
    if (isResting && restTimer > 0) {
      interval = setInterval(() => {
        setRestTimer((prev) => prev - 1)
      }, 1000)
    } else if (restTimer === 0 && isResting) {
      setIsResting(false)
    }
    return () => clearInterval(interval)
  }, [isResting, restTimer])

  const startRest = () => {
    setRestTimer(workout.exercises[currentExercise].rest)
    setIsResting(true)
  }

  const completeSet = () => {
    const newCompletedSets = [...completedSets]
    if (!newCompletedSets[currentExercise]) {
      newCompletedSets[currentExercise] = []
    }
    newCompletedSets[currentExercise].push({ reps, weight: workout.exercises[currentExercise].weight })
    setCompletedSets(newCompletedSets)
    setSets((prev) => prev + 1)
    setReps(0)

    if (sets + 1 < workout.exercises[currentExercise].sets) {
      startRest()
    }
  }

  const nextExercise = () => {
    if (currentExercise < workout.exercises.length - 1) {
      setCurrentExercise((prev) => prev + 1)
      setSets(0)
      setReps(0)
      setIsResting(false)
      setRestTimer(0)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const currentEx = workout.exercises[currentExercise]
  const progress = ((currentExercise + sets / currentEx.sets) / workout.exercises.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{workout.name}</h1>
            <p className="text-gray-600">
              Exercício {currentExercise + 1} de {workout.exercises.length}
            </p>
          </div>
          <Badge variant="secondary" className="text-lg px-3 py-1">
            {Math.round(progress)}%
          </Badge>
        </div>

        {/* Progress Bar */}
        <Progress value={progress} className="h-2" />

        {/* Rest Timer */}
        {isResting && (
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="pt-6">
              <div className="text-center">
                <Timer className="h-12 w-12 mx-auto mb-4 text-orange-600" />
                <h3 className="text-2xl font-bold text-orange-800 mb-2">Tempo de Descanso</h3>
                <div className="text-4xl font-mono font-bold text-orange-600 mb-4">{formatTime(restTimer)}</div>
                <Button onClick={() => setIsResting(false)} className="bg-orange-600 hover:bg-orange-700">
                  Pular Descanso
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Current Exercise */}
        <Card className="border-2 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Dumbbell className="h-6 w-6" />
              {currentEx.name}
            </CardTitle>
            <div className="flex gap-4 text-sm text-gray-600">
              <span>Séries: {currentEx.sets}</span>
              <span>Repetições: {currentEx.reps}</span>
              <span>Peso: {currentEx.weight}</span>
              <span>Descanso: {currentEx.rest}s</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Instructions */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Instruções:</h4>
              <p className="text-sm text-gray-700">{currentEx.instructions}</p>
            </div>

            {/* Set Progress */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Rep Counter */}
              <div className="text-center space-y-4">
                <h4 className="font-semibold">Repetições</h4>
                <div className="flex items-center justify-center gap-4">
                  <Button variant="outline" size="icon" onClick={() => setReps(Math.max(0, reps - 1))}>
                    <Minus className="h-4 w-4" />
                  </Button>
                  <div className="text-4xl font-bold w-20 text-center">{reps}</div>
                  <Button variant="outline" size="icon" onClick={() => setReps(reps + 1)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Set Counter */}
              <div className="text-center space-y-4">
                <h4 className="font-semibold">Série Atual</h4>
                <div className="text-4xl font-bold">
                  {sets + 1} / {currentEx.sets}
                </div>
                <Progress value={(sets / currentEx.sets) * 100} className="w-full" />
              </div>
            </div>

            {/* Completed Sets */}
            {completedSets[currentExercise] && completedSets[currentExercise].length > 0 && (
              <div>
                <h4 className="font-semibold mb-2">Séries Concluídas:</h4>
                <div className="flex gap-2 flex-wrap">
                  {completedSets[currentExercise].map((set, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" />
                      {set.reps} reps
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              {sets < currentEx.sets ? (
                <Button onClick={completeSet} className="flex-1 bg-green-600 hover:bg-green-700" disabled={reps === 0}>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Concluir Série
                </Button>
              ) : (
                <Button
                  onClick={nextExercise}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                  disabled={currentExercise >= workout.exercises.length - 1}
                >
                  {currentExercise >= workout.exercises.length - 1 ? "Treino Concluído!" : "Próximo Exercício"}
                </Button>
              )}

              <Button
                variant="outline"
                onClick={() => {
                  setReps(0)
                  setSets(0)
                }}
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Exercise List */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Exercícios</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {workout.exercises.map((exercise, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border ${
                    index === currentExercise
                      ? "border-blue-500 bg-blue-50"
                      : completedSets[index] && completedSets[index].length === exercise.sets
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{exercise.name}</h4>
                      <p className="text-sm text-gray-600">
                        {exercise.sets} séries × {exercise.reps} reps
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {completedSets[index] && (
                        <Badge variant="secondary">
                          {completedSets[index].length}/{exercise.sets}
                        </Badge>
                      )}
                      {index === currentExercise && <Badge className="bg-blue-600">Atual</Badge>}
                      {completedSets[index] && completedSets[index].length === exercise.sets && (
                        <Badge className="bg-green-600">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Concluído
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
