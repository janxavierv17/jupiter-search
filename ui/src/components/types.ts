import { User } from "../redux/features/users/types";

export interface IsOpenProp {
	isOpen: boolean;
}

export interface UserListProps extends IsOpenProp {
	user: User;
	showEmail?: boolean;
}

export type IsSelectedProp = {
	isSelected: boolean;
};
