import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Item {
    "id": number,
    "title": string,
    "price": number,
    "description": string,
    "category": string,
    "image": string,
    "count": number
}

type PayloadData = Omit<Item, 'count'>

interface InitialState {
    items: Item[];
}

const initialState: InitialState = {
    items: []
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem: (state: InitialState, payload: PayloadAction<PayloadData>) => {
            const alreadyExist = state.items.find(x=> x.id === payload.payload.id);
            if(alreadyExist){
                alreadyExist.count++
            }else{
                state.items.push({
                    ...payload.payload,
                    count: 1
                });
            }

            return state
        },
        removeItem: (state: InitialState, payload: PayloadAction<PayloadData>) => {
            const alreadyExist = state.items.find(x=> x.id === payload.payload.id);
            if(alreadyExist){
                if(alreadyExist.count === 1){
                    state.items = state.items.filter(x=> x.id !== payload.payload.id)
                }else{
                    alreadyExist.count--
                }
            }
        }
    }
});

export default cartSlice.reducer

export const { addItem, removeItem } = cartSlice.actions