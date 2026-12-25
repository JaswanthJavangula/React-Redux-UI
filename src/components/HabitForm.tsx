import Button from "./Button";

export default function HabitForm() {
    return (
        <form className="flex gap-2">
            <input type="text" placeholder="Add New Habit"
                className="flex-1 rounded-lg bg-zinc-800 px-4 py-2 outline-none focus-visible:ring-2 focus-visible:ring-violet-600" />
            <Button>Add Habit</Button>
        </form>
    )
}