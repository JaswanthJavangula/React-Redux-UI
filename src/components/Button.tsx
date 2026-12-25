type ButtonProps = {
    children: React.ReactNode
}
export default function Button({ children }: ButtonProps) {
    return (
        <button className="bg-violet-600 hover:bg-violet-500 transition-colors px-2 py-1 rounded disabled:cursor-not-allowed">{children}</button>
    )
}