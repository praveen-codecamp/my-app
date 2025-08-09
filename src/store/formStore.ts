import { createSlice } from '@reduxjs/toolkit';

interface FormState {
  isLoading: boolean;
  error: null;
  forms: any;
  isSubmitted: boolean;
}

const initialState: FormState = {
  isSubmitted: false,
  isLoading: false,
  error: null,
  forms: undefined
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    submitForm: (state) => {
      state.isSubmitted = true;
    },
    resetForm: (state) => {
      state.isSubmitted = false;
    },
  },
});

export const { submitForm, resetForm } = formSlice.actions;
export default formSlice.reducer;