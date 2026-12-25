import '../css/index-apphealthtracker.css'
import Header from './Header'
import HabitForm from './HabitForm'
import HabitList from './HabitList'

export default function AppHealthTracker() {
    return <div className="max-w-2xl mx-auto p-4 flex flex-col gap-4">
        <Header />
        <HabitForm />
        <HabitList />
    </div>

}

