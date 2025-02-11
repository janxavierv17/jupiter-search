import { screen, fireEvent } from "@testing-library/react";
import { Search } from "./Search";
import { useAppDispatch } from "../../hooks";
import { setSearchValue } from "../../redux/features/users/usersSlice";
import { renderWithStore } from "../../utils/test-utils";

jest.mock("../../utils/config");

jest.mock("../../hooks", () => ({
	useAppDispatch: jest.fn(),
}));

describe("Search Component", () => {
	let dispatch: jest.Mock;

	beforeEach(() => {
		dispatch = jest.fn();
		(useAppDispatch as unknown as jest.Mock).mockReturnValue(dispatch);
	});

	it("should render search input and clear button", () => {
		renderWithStore(<Search />);

		const searchInput = screen.getByPlaceholderText("Search");
		const clearButton = screen.getByLabelText("Clear search");

		expect(searchInput).toBeInTheDocument();
		expect(clearButton).toBeInTheDocument();
	});

	it("should update input value and dispatch setSearchValue action on input change", () => {
		renderWithStore(<Search />);

		const searchInput = screen.getByPlaceholderText("Search");

		fireEvent.change(searchInput, { target: { value: "John" } });

		expect(searchInput).toHaveValue("John");
		expect(dispatch).toHaveBeenCalledWith(setSearchValue("John"));
	});
});
