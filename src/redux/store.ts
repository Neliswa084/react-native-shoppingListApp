import { configureStore } from '@reduxjs/toolkit'
import listItemReducer from './reducers/listItemSlice'

const store = configureStore({
  reducer: {
    listItem: listItemReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export default store