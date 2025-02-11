export type UserStatus = "attended" | "absent";

export type User = {
	id: string;
	name: string;
	email: string;
	status: UserStatus;
	imageSrc: string;
};

export type UserState = {
	users: User[];
	searchValue: string;
	status: UserStatus;
	sections: {
		isAttendedOpen: boolean;
		isAbsentOpen: boolean;
	};
};
