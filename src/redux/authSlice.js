import { createSlice } from '@reduxjs/toolkit';
import { logOut } from './usersSlice';

const initialState = {
  userDetails: null,
  userToken: null,
};

const  authSlice = createSlice({
    name: 'user',
    initialState, 
    reducers: {
        setUserDetails: (state, action) => {
            state.userDetails = action.payload;
            state.userToken = action.payload.token;
        },

        logout: (state,action) => {
            state.userDetails = null;
            state.userToken = null;
        }
    }
})

export const { setUserDetails, logout } = authSlice.actions;

export default authSlice.reducer;