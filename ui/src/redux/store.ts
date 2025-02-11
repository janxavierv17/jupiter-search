import { configureStore } from "@reduxjs/toolkit";
import { usersApiSlice } from "./features/users/usersApiSlice";
import userReducer from "./features/users/usersSlice";

export const store = configureStore({
	reducer: {
		users: userReducer,
		[usersApiSlice.reducerPath]: usersApiSlice.reducer,
	},
	middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(usersApiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppStore = typeof store;
export type AppDispatch = typeof store.dispatch;
