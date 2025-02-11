import type { Meta, StoryObj } from "@storybook/react";
import { Search } from "./Search";
import { StoreProvider } from "../../utils/StoreProvider";
import { userEvent } from "@storybook/test";
import { within } from "@testing-library/react";
import { expect } from "@storybook/jest";

const meta = {
	title: "Components/Search Box",
	component: Search,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
} satisfies Meta<typeof Search>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	decorators: [(story) => <StoreProvider>{story()}</StoreProvider>],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const searchInput = await canvas.getByPlaceholderText("Search");
		const clearButton = await canvas.getByLabelText("Clear search");

		await userEvent.type(searchInput, "John");
		await expect(searchInput).toHaveValue("John");
		await expect(clearButton).toBeVisible();

		await userEvent.click(clearButton);
		await expect(searchInput).toHaveValue("");
	},
};
