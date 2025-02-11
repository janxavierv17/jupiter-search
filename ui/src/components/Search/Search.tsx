import { SlMagnifier } from "react-icons/sl";
import { ClearButton, IconWrapper, SearchContainer, SearchInputContainer, SearchInput } from "./Search.styles";
import { useState } from "react";
import { setSearchValue } from "../../redux/features/users/usersSlice";
import { useAppDispatch } from "../../hooks";

/** Search through a list of users. */
export const Search = () => {
	const [value, setValue] = useState("");
	const dispatch = useAppDispatch();

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setValue(e.target.value);
		dispatch(setSearchValue(e.target.value));
	};

	const handleClear = () => {
		setValue("");
		dispatch(setSearchValue(""));
	};

	return (
		<SearchContainer>
			<SearchInputContainer>
				<IconWrapper>
					<SlMagnifier />
				</IconWrapper>
				<SearchInput
					type="search"
					placeholder="Search"
					value={value}
					onChange={handleChange}
					aria-label="Search"
				/>
				<ClearButton type="button" isOpen={value.length > 0} onClick={handleClear} aria-label="Clear search">
					×
				</ClearButton>
			</SearchInputContainer>
		</SearchContainer>
	);
};
