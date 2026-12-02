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
}

const initialState: ItemState = {
  items: [],
  loaded: false,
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
    },

    editItem: (state, action: PayloadAction<{ id: string; name: string; quantity: number }>) => {
      const item = state.items.find((i) => i.id === action.payload.id)
      if (item) {
        item.name = action.payload.name
        item.quantity = action.payload.quantity
      }
    },

    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.id !== action.payload)
    },

    toggleItem: (state, action: PayloadAction<string>) => {
      const item = state.items.find((i) => i.id === action.payload)
      if (item) {
        item.checked = !item.checked
      }
    },
  },
})

export const { setItems, addItem, editItem, deleteItem, toggleItem } = listItemSlice.actions
export default listItemSlice.reducer