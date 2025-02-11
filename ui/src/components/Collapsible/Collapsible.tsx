import { useMemo, useState } from "react";
import { Section, SectionHeader, StyledChevronDown } from "./Collapsible.styles";
import { UserList } from "../UserList/UserList";
import { useGetUsersQuery } from "../../redux/features/users/usersApiSlice";
import { toggleCollapisbleSection } from "../../redux/features/users/usersSlice";
import { UserStatus } from "../../redux/features/users/types";
import { useAppDispatch, useAppSelector } from "../../hooks";

/** Show or hide the list of users */
export const Collapsible = () => {
	const dispatch = useAppDispatch();
	const [collapse, setCollapse] = useState<boolean>(true);
	const {
		searchValue,
		sections: { isAttendedOpen, isAbsentOpen },
	} = useAppSelector((state) => {
		return state.users;
	});

	const { data: users, isLoading } = useGetUsersQuery();

	const handleOnClick = (status: UserStatus) => {
		setCollapse(!collapse);
		dispatch(toggleCollapisbleSection(status));
	};

	const filteredUsers = useMemo(() => {
		return users?.filter(
			(user) =>
				user.name.toLowerCase().includes(searchValue.toLowerCase()) ||
				user.email.toLowerCase().includes(searchValue.toLowerCase())
		);
	}, [users, searchValue]);

	const groupedUsers = {
		attended: filteredUsers?.filter((user) => user.status === "attended"),
		absent: filteredUsers?.filter((user) => user.status === "absent"),
	};

	if (isLoading) return <p>Loading...</p>;

	return (
		<>
			<Section>
				<SectionHeader onClick={() => handleOnClick("attended")}>
					<h1>Attended</h1>
					<StyledChevronDown size={20} isOpen={isAttendedOpen} />
				</SectionHeader>
			</Section>
			{isAttendedOpen &&
				users &&
				groupedUsers?.attended?.map((user) => {
					return <UserList key={user.id} user={user} isOpen={isAttendedOpen} />;
				})}
			<Section>
				<SectionHeader onClick={() => handleOnClick("absent")}>
					<h1>Absent</h1>
					<StyledChevronDown size={20} isOpen={isAbsentOpen} />
				</SectionHeader>
			</Section>
			{isAbsentOpen &&
				users &&
				groupedUsers?.absent?.map((user) => {
					return <UserList key={user.id} user={user} isOpen={isAbsentOpen} />;
				})}
		</>
	);
};
