import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface ShoppingItem {
  id: string
  name: string
  quantity: number
  checked: boolean
}

export interface ItemState {
  items: ShoppingItem[]
  loaded: boolean
  message: string
}

const initialState: ItemState = {
  items: [],
  loaded: false,
  message: '',
}

export const listItemSlice = createSlice({
  name: 'listItem',
  initialState,
  reducers: {
    setItems: (state, action: PayloadAction<ShoppingItem[]>) => {
      state.items = action.payload
      state.loaded = true
    },

    addItem: (state, action: PayloadAction<{ name: string; quantity: number }>) => {
      state.items.push({
        id: Date.now().toString(),
        name: action.payload.name,
        quantity: action.payload.quantity,
        checked: false,
      })
      state.message = action.payload.name + ' was added.'
    },

    editItem: (state, action: PayloadAction<{ id: string; name: string; quantity: number }>) => {
      const item = state.items.find((i) => i.id === action.payload.id)
      if (item) {
        item.name = action.payload.name
        item.quantity = action.payload.quantity
        state.message = item.name + ' was updated.'
      }
    },

    deleteItem: (state, action: PayloadAction<string>) => {
      const item = state.items.find((i) => i.id === action.payload)
      if (item) {
        state.message = item.name + ' was deleted.'
      }
      state.items = state.items.filter((i) => i.id !== action.payload)
    },

    toggleItem: (state, action: PayloadAction<string>) => {
      const item = state.items.find((i) => i.id === action.payload)
      if (item) {
        item.checked = !item.checked
      }
    },

    clearMessage: (state) => {
      state.message = ''
    },
  },
})

export const { setItems, addItem, editItem, deleteItem, toggleItem, clearMessage } = listItemSlice.actions
export default listItemSlice.reducer