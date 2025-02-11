import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserState, UserStatus } from "./types";

const initialState: UserState = {
	users: [],
	searchValue: "",
	status: "attended",
	sections: {
		isAttendedOpen: true,
		isAbsentOpen: true,
	},
};

const usersSlice = createSlice({
	name: "users",
	initialState,
	reducers: {
		setSearchValue: (state, action: PayloadAction<string>) => {
			state.searchValue = action.payload;
		},
		toggleCollapisbleSection: (state, action: PayloadAction<UserStatus>) => {
			if (action.payload === "attended") {
				state.sections.isAttendedOpen = !state.sections.isAttendedOpen;
			} else {
				state.sections.isAbsentOpen = !state.sections.isAbsentOpen;
			}
		},
	},
});

export const { setSearchValue, toggleCollapisbleSection } = usersSlice.actions;
export default usersSlice.reducer;
