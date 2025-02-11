import { Container, StyledMain } from "./Home.styles";

type Props = {
	children: React.ReactNode;
};

export const HomeLayout = ({ children }: Props) => {
	return (
		<StyledMain>
			<Container>{children}</Container>
		</StyledMain>
	);
};
