import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getConfig } from "../../../utils/config";
import { User } from "./types";

export const usersApiSlice = createApi({
	baseQuery: fetchBaseQuery({ baseUrl: getConfig("VITE_API_BASE_URL") }),
	reducerPath: "usersApi",
	tagTypes: ["Users"],
	endpoints: (build) => ({
		getUsers: build.query<User[], void>({
			query: () => "/users",
			keepUnusedDataFor: 10,
			providesTags: ["Users"],
		}),
	}),
});

export const { useGetUsersQuery } = usersApiSlice;
