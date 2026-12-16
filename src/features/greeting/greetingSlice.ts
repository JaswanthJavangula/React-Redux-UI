import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface GreetingState {
  message: string
}

const initialState: GreetingState = {
  message: 'Hello, World!',
}

const greetingSlice = createSlice({
  name: 'greeting',
  initialState,
  reducers: {
    setMessage: (state, action: PayloadAction<string>) => {
      state.message = action.payload
    },
  },
})

export const { setMessage } = greetingSlice.actions
export default greetingSlice.reducer
