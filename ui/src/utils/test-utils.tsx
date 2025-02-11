// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { configureStore, StateFromReducersMapObject, PreloadedState } from "@reduxjs/toolkit";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import userReducer from "../redux/features/users/usersSlice";
import { usersApiSlice } from "../redux/features/users/usersApiSlice";

const rootReducer = {
	users: userReducer,
	[usersApiSlice.reducerPath]: usersApiSlice.reducer,
};
type RootState = StateFromReducersMapObject<typeof rootReducer>;
const preloadedState: PreloadedState<RootState> = {
	users: {
		users: [], // Or your mockUsers array
		searchValue: "",
		status: "attended",
		sections: {
			isAttendedOpen: true,
			isAbsentOpen: true,
		},
	},
	usersApi: {
		queries: {
			"getUsers(undefined)": {
				status: "fulfilled",
				endpointName: "getUsers",
				requestId: "yR8gFu8JZaMPI8_dsMsCw",
				startedTimeStamp: 1739193512472,
				data: [
					{
						name: "Dianne Russel",
						email: "jane@hotmail.com",
						status: "attended",
						imageSrc: `https://xsgames.co/randomusers/avatar.php?g=female&uid=${Math.random()}`,
					},
					{
						name: "John Doe",
						email: "john.doe@example.com",
						status: "absent",
						imageSrc: `https://xsgames.co/randomusers/avatar.php?g=male&uid=${Math.random()}`,
					},
					{
						name: "Alice Smith",
						email: "alice.smith@example.com",
						status: "attended",
						imageSrc: `https://xsgames.co/randomusers/avatar.php?g=female&uid=${Math.random()}`,
					},
					{
						name: "Bob Johnson",
						email: "bob.johnson@example.com",
						status: "absent",
						imageSrc: `https://xsgames.co/randomusers/avatar.php?g=male&uid=${Math.random()}`,
					},
					{
						name: "Emma Brown",
						email: "emma.brown@example.com",
						status: "attended",
						imageSrc: `https://xsgames.co/randomusers/avatar.php?g=female&uid=${Math.random()}`,
					},
					{
						name: "Charlie White",
						email: "charlie.white@example.com",
						status: "absent",
						imageSrc: `https://xsgames.co/randomusers/avatar.php?g=male&uid=${Math.random()}`,
					},
				],
				fulfilledTimeStamp: 1739193512759,
			},
		},
		mutations: {},
		provided: {
			Users: {
				__internal_without_id: ["getUsers(undefined)"],
			},
		},
		subscriptions: {
			"getUsers(undefined)": {
				"5vCzE2w9Vt9JKucA8Vf12": {
					pollingInterval: 0,
					skipPollingIfUnfocused: false,
				},
			},
		},
		config: {
			online: true,
			focused: true,
			middlewareRegistered: true,
			refetchOnFocus: false,
			refetchOnReconnect: false,
			refetchOnMountOrArgChange: false,
			keepUnusedDataFor: 60,
			reducerPath: "usersApi",
			invalidationBehavior: "delayed",
		},
	},
};

const store = configureStore({
	reducer: {
		users: rootReducer,
		[usersApiSlice.reducerPath]: usersApiSlice.reducer,
	},
	preloadedState,
	middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(usersApiSlice.middleware),
});

export const renderWithStore = (ui: React.ReactNode) => {
	const wrapper = ({ children }: { children: React.ReactNode }) => <Provider store={store}>{children}</Provider>;
	return render(ui, { wrapper });
};
