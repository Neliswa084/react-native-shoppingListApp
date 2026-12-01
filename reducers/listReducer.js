import {createSlice} from '@reduxjs/toolkit';

const listSlice = createSlice({
  name: 'list',
  initialState: [],
  reducers: {
    addLists:(state, action) => {
        return action.payload

    },

    addList:(state, action) => {
        if(state.length >0 ) {
            state = [action.payload ]
        }else {
            state = [...state, action.payload]
        }
        return state
    },
    updateList:(state, action) => {
        return state.map(list => {
            if(list.id === action.payload.id){
                return action.payload
            }
            return list
        })
    },
    deleteList:(state, action) => {
        return state.filter(list => list.id !== action.payload)
    }
}


})

export const {addLists, addList, updateList, deleteList} = listSlice.actions
export default listSlice.reducer

