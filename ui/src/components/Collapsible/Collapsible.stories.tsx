import type { Meta, StoryObj } from "@storybook/react";
import { Collapsible } from "./Collapsible";
import { StoreProvider } from "../../utils/StoreProvider";

const meta = {
	title: "Components/Collapsible",
	component: Collapsible,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
} satisfies Meta<typeof Collapsible>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	decorators: [(story) => <StoreProvider>{story()}</StoreProvider>],
};
