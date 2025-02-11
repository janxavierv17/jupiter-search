import styled from "styled-components";
export const StyledMain = styled.main`
	background-color: white;
	@media (min-width: 480px) {
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #64748b;
		height: 100vh;
		padding: 1rem;
	}

	@media (min-width: 768px) {
		padding: 2rem;
	}
`;

export const Container = styled.div`
	background-color: white;
	padding: 1.5rem;

	@media (min-width: 480px) {
		padding: 2rem;
		border-radius: 12px;
		border: 2px solid #94a3b8;
		box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
		width: 100%;
		max-width: 600px;
	}

	@media (min-width: 768px) {
		max-width: 50%;
		padding: 1rem;
	}
`;
