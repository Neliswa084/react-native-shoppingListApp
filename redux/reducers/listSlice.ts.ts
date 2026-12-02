import { createSlice } from '@reduxjs/toolkit'
import type { ShoppingItem } from './listItemSlice'

export interface ShoppingList {
  id?: string
  userId: string
  name: string
  notes: string
  category: string
  items: ShoppingItem[]
  createdAt: string
}

export interface ListState {
  lists: ShoppingList[]
  loading: boolean
  error: string | null
}

const initialState: ListState = {
  lists: [],
  loading: false,
  error: null,
}

export const listSlice = createSlice({
  name: 'list',
  initialState,
  reducers: {},
})

export default listSlice.reducer