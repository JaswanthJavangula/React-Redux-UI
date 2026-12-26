import Button from "./Button";
import { eachDayOfInterval, startOfWeek, endOfWeek, isFuture } from "date-fns"
export default function HabitList() {
    const habits = [
        { id: "1", name: "Drink Water" },
        { id: "2", name: "Exercise" },
        { id: "3", name: "Read Book" }];
    if (habits.length === 0) {
        return <p className="text-center text-zinc-500 py-12">No Habits Yet. Add a new habit above.</p>
    }
    return <>
        <div className="flex flex-col gap-3">
            {habits.map(habit => (
                <HabitItem key={habit.id} habitItem={habit} />
            ))}

        </div>
    </>
}

type HabitItemProps = {
    habitItem: { id: string, name: string }
}

function HabitItem({ habitItem }: HabitItemProps) {
    const visibleDates = eachDayOfInterval({
        start: startOfWeek(new Date()),
        end: endOfWeek(new Date())
    })
    return (
        <div className="p-4 bg-zinc-800 p-4 flex flex-col gap-3 rounded-xl">
            <div className="flex items-center justify-between">
                <div className="flex  gap-3 items-center">
                    <span className="font-medium">{habitItem.name}</span>
                    <span className="text-sm text-amber-400">🔥</span>
                </div>
                <Button disabled={false}>Delete</Button>
            </div>
            <div className="flex gap-2">
                {visibleDates.map(date => (
                    <Button key={date.toISOString()} disabled={isFuture(date)}>
                        <span className="font-medium">{date.toLocaleDateString("en-US", { weekday: "short" })}</span>
                    </Button>
                ))}
            </div>
        </div>
    )
}