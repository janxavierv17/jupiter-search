import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/jest";
import { UserList } from "./UserList";
import { StoreProvider } from "../../utils/StoreProvider";
import { User } from "../../redux/features/users/types";
import { within } from "@testing-library/react";
import { userEvent } from "@storybook/test";

const meta = {
	title: "Components/User List",
	component: UserList,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
} satisfies Meta<typeof UserList>;

export default meta;
type Story = StoryObj<typeof meta>;
const sampleUser: User = {
	id: "1",
	status: "attended",
	name: "Dianne Russel",
	email: "jane@hotmail.com",
	imageSrc: "https://xsgames.co/randomusers/avatar.php?g=female&uid=0.49880755071935967",
};

export const Default: Story = {
	args: {
		isOpen: true,
		showEmail: true,
		user: sampleUser,
	},
	decorators: [(story) => <StoreProvider>{story()}</StoreProvider>],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const userItem = await canvas.getByTestId(`user-item-${sampleUser.id}`);

		expect(userItem.closest("div")).toHaveStyle("background-color: rgba(255, 255, 255, 255)");
	},
};

export const WithoutEmail: Story = {
	args: {
		isOpen: true,
		showEmail: false,
		user: sampleUser,
	},
	decorators: [(story) => <StoreProvider>{story()}</StoreProvider>],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const userItem = await canvas.getByTestId(`user-item-${sampleUser.id}`);

		await userEvent.click(userItem);

		userItem.style.transition = "none";
		await expect(window.getComputedStyle(userItem).backgroundColor).toBe("rgb(244, 241, 253)");
	},
};
