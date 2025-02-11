import { render, screen, fireEvent } from "@testing-library/react";
import { UserList } from "./UserList";
import { User } from "../../redux/features/users/types";
import { List, UserItem } from "./UserList.styles";

const mockUser: User = {
	id: "1",
	status: "attended",
	name: "Dianne Russel",
	email: "jane@hotmail.com",
	imageSrc: "",
};

describe("UserList", () => {
	it("should render the component with the user's email", () => {
		const { getByText } = render(<UserList user={mockUser} isOpen={true} />);

		expect(getByText(mockUser.name)).toBeInTheDocument();
		expect(getByText(mockUser.email)).toBeInTheDocument();
	});

	it("should render the component without the user's email", () => {
		const { getByText } = render(<UserList user={mockUser} isOpen={true} showEmail={false} />);

		expect(getByText(mockUser.name)).toBeInTheDocument();
	});

	it("should select and deselect a user on click", () => {
		render(<UserList user={mockUser} isOpen={true} />);

		const userItem = screen.getByTestId(`user-item-${mockUser.id}`);
		expect(userItem).toBeInTheDocument();

		fireEvent.click(userItem);
		const selectedStyle = window.getComputedStyle(userItem).backgroundColor;
		expect(selectedStyle).toBe("rgb(242, 245, 247)");
	});
});

describe("List styled component", () => {
	it("should be visible when isOpen is true", () => {
		const { container } = render(<List isOpen={true} />);

		expect(container.firstChild).toHaveStyle("display: block");
	});

	it("should be hidden when isOpen is false", () => {
		const { container } = render(<List isOpen={false} />);

		expect(container.firstChild).toHaveStyle("display: none");
	});
});

describe("UserItem styled component", () => {
	it("should have selected styles when isSelected is true", () => {
		const { container } = render(<UserItem isSelected={true} />);
		const userItem = container.firstChild as HTMLElement;
		const computedStyles = window.getComputedStyle(userItem);

		expect(computedStyles.backgroundColor).toBe("rgb(242, 245, 247)");
		expect(userItem).toHaveStyle("color: #6B46EF");
	});
	it("should have default styles when isSelected is false", () => {
		const { container } = render(<UserItem isSelected={false} />);
		const userItem = container.firstChild as HTMLElement;
		const computedStyles = window.getComputedStyle(userItem);

		expect(computedStyles.backgroundColor).toBe("rgb(242, 245, 247)");
		expect(computedStyles.color).toBe("white");
	});
});
