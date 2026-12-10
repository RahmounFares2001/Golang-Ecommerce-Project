import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ProductState {
    homeChosenCategory: string;
    descriptionButton: string;
}

const initialState: ProductState = {
    homeChosenCategory: 'all',
    descriptionButton: 'description',
};

export const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
        setCategory: (state, action: PayloadAction<string>) => {
            state.homeChosenCategory = action.payload;
        },
        setDescriptionButton: (state, action: PayloadAction<string>) => {
            state.descriptionButton = action.payload;
        }
    },
});

export const { setCategory, setDescriptionButton } = productSlice.actions;

export default productSlice.reducer;