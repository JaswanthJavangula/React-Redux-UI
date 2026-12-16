import { useAppDispatch, useAppSelector } from './app/hooks'
import { setMessage } from './features/greeting/greetingSlice'

function App() {
  const message = useAppSelector((state) => state.greeting.message)
  const dispatch = useAppDispatch()

  return (
    <div className="app">
      <h1>{message}</h1>
      <p>This page's text is served from the Redux store.</p>
      <button type="button" onClick={() => dispatch(setMessage('Hello from Redux!'))}>
        Update message
      </button>
    </div>
  )
}

export default App
