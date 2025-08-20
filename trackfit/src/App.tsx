import { Header } from './components/Header'
import { WorkoutCard } from './components/WorkoutCard'

export default function App() {
  return (
    <div className="container">
      <Header />
      <div className="grid" style={{ marginTop: 16 }}>
        <WorkoutCard
          id="1"
          date="15/08/2025"
          durationMinutes={60}
          intensity={5}
          title="Zumba"
        />
        <WorkoutCard
          id="2"
          date="16/08/2025"
          durationMinutes={45}
          intensity={3}
          title="Corrida Leve"
        />
      </div>
    </div>
  )
}
