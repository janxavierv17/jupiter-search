import { useState } from "react";
import { UserListProps } from "../types";
import { Avatar, List, UserInfo, UserItem } from "./UserList.styles";

export const UserList = (props: UserListProps) => {
	const { isOpen, user, showEmail = true } = props;
	const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

	const handleSelectUser = (userId: string) => {
		setSelectedUserId((prev) => (prev === userId ? null : userId));
	};

	return (
		<List isOpen={isOpen}>
			<UserItem
				data-testid={`user-item-${user.id}`}
				key={user.id}
				isSelected={selectedUserId === user.id}
				onClick={() => handleSelectUser(user.id)}
			>
				<Avatar>
					<img src={user.imageSrc} alt={user.name} />
				</Avatar>
				<UserInfo>
					<p>{user.name}</p>
					{showEmail ? <p>{user.email}</p> : null}
				</UserInfo>
			</UserItem>
		</List>
	);
};
