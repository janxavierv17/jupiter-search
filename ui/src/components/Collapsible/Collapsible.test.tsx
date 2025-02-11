import { fireEvent, screen } from "@testing-library/react";
import { Collapsible } from "./Collapsible";
import { renderWithStore } from "../../utils/test-utils";
import { useAppSelector, useAppDispatch } from "../../hooks";
import { User, UserStatus } from "../../redux/features/users/types";
import fetch from "jest-fetch-mock";
import { toggleCollapisbleSection } from "../../redux/features/users/usersSlice";

jest.mock("../../utils/config");

jest.mock("../../hooks");

type UserState = {
	users: {
		users: User[];
		searchValue: string;
		status: UserStatus;
		sections: {
			isAttendedOpen: boolean;
			isAbsentOpen: boolean;
		};
	};
};

describe("Collapsible", () => {
	const mockUseSelector = (f: (users: UserState) => void) =>
		f({
			users: {
				users: [{ id: "1", name: "mock", email: "mockEmail", status: "attended", imageSrc: "" }],
				searchValue: "",
				status: "attended",
				sections: {
					isAttendedOpen: true,
					isAbsentOpen: true,
				},
			},
		});

	beforeEach(() => {
		(useAppSelector as unknown as jest.Mock).mockImplementation(mockUseSelector);
		const mockDispatch = jest.fn();
		(useAppDispatch as unknown as jest.Mock).mockReturnValue(mockDispatch);
	});

	it("should render attended and absent sections", () => {
		fetch.mockResponse(JSON.stringify([]));
		renderWithStore(<Collapsible />);

		expect(screen.getByText("Attended")).toBeInTheDocument();
		expect(screen.getByText("Absent")).toBeInTheDocument();
	});

	it("should dispatch toggleCollapisbleSection when a section is clicked", () => {
		const mockDispatch = useAppDispatch();
		renderWithStore(<Collapsible />);

		fireEvent.click(screen.getByText("Attended"));

		expect(mockDispatch).toHaveBeenCalledWith(toggleCollapisbleSection("attended"));

		fireEvent.click(screen.getByText("Absent"));

		expect(mockDispatch).toHaveBeenCalledWith(toggleCollapisbleSection("absent"));
	});
});
