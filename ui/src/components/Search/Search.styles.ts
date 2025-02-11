import styled from "styled-components";
import { BREAKPOINTS } from "../../utils/constants";
import { IsOpenProp } from "../types";

export const SearchContainer = styled.div`
	position: relative;
	width: 100%;
	padding: 8px;

	@media (min-width: ${BREAKPOINTS.sm}) {
		padding: 12px;
		background: transparent;
	}

	@media (min-width: ${BREAKPOINTS.md}) {
		max-width: 400px;
	}
`;

export const SearchInputContainer = styled.div`
	position: relative;
	width: 100%;
`;

export const SearchInput = styled.input`
	width: 100%;
	padding: 12px 16px 12px 40px;
	border: 1px solid #e2e8f0;
	color: #8e9aa5;
	border-radius: 8px;
	font-size: 16px;
	line-height: 1.5;
	outline: none;
	background: white;
	transition: all 0.2s ease-in-out;

	&:focus {
		border-color: "#6B46EF";
		box-shadow: 0 0 0 2px rgba(167, 139, 250, 0.2);
	}

	&::placeholder {
		color: #94a3b8;
	}

	@media (min-width: ${BREAKPOINTS.sm}) {
		font-size: 14px;
		padding: 10px 14px 10px 36px;
	}
`;

export const IconWrapper = styled.div`
	position: absolute;
	left: 12px;
	top: 50%;
	transform: translateY(-50%);
	pointer-events: none;
	color: #8e9aa5;
	display: flex;
	align-items: center;
	justify-content: center;
`;

export const ClearButton = styled.button<IsOpenProp>`
	position: absolute;
	right: 12px;
	top: 50%;
	transform: translateY(-50%);
	background: none;
	border: none;
	padding: 4px;
	cursor: pointer;
	color: #94a3b8;
	opacity: ${(props) => (props.isOpen ? "1" : "0")};
	visibility: ${(props) => (props.isOpen ? "visible" : "hidden")};
	transition: opacity 0.2s ease-in-out;

	&:hover {
		color: #64748b;
	}
`;
