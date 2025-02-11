import reducer, { setSearchValue, toggleCollapisbleSection } from "./usersSlice";
import { UserState } from "./types";

describe("usersSlice reducer", () => {
	let initialState: UserState;

	beforeEach(() => {
		initialState = {
			users: [],
			searchValue: "",
			status: "attended",
			sections: {
				isAttendedOpen: true,
				isAbsentOpen: true,
			},
		};
	});

	it("should handle setSearchValue", () => {
		const newState = reducer(initialState, setSearchValue("John"));
		expect(newState.searchValue).toBe("John");
	});

	it("should toggle isAttendedOpen when toggleCollapisbleSection is called with 'attended'", () => {
		const newState = reducer(initialState, toggleCollapisbleSection("attended"));
		expect(newState.sections.isAttendedOpen).toBe(false);

		const toggledBackState = reducer(newState, toggleCollapisbleSection("attended"));
		expect(toggledBackState.sections.isAttendedOpen).toBe(true);
	});

	it("should toggle isAbsentOpen when toggleCollapisbleSection is called with 'absent'", () => {
		const newState = reducer(initialState, toggleCollapisbleSection("absent"));
		expect(newState.sections.isAbsentOpen).toBe(false);

		const toggledBackState = reducer(newState, toggleCollapisbleSection("absent"));
		expect(toggledBackState.sections.isAbsentOpen).toBe(true);
	});
});
