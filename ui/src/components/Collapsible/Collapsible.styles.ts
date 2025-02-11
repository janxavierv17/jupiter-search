import { GoChevronRight } from "react-icons/go";

import styled from "styled-components";
import { IsOpenProp } from "../types";

export const StyledChevronDown = styled(GoChevronRight)<IsOpenProp>`
	transform: ${(props) => (props.isOpen ? "rotate(90deg)" : "rotate(0)")};
	transition: transform 0.4s ease;
	color: #8e9aa5;
`;

export const CollapsibleContainer = styled.div`
	max-width: 500px;
	width: 100%;
	background: white;
	border-radius: 8px;
	overflow: hidden;
`;

export const SearchInput = styled.input`
	width: 100%;
	padding: 12px 12px 12px 40px;
	border: none;
	font-size: 16px;
	outline: none;
	border-bottom: 1px solid #eee;
`;

export const SearchWrapper = styled.div`
	position: relative;
`;

export const SearchIcon = styled.div`
	position: absolute;
	left: 12px;
	top: 50%;
	transform: translateY(-50%);
	color: #666;
`;
export const Section = styled.div`
	border-bottom: 1px solid #eee;
`;

export const SectionHeader = styled.button`
	width: 100%;
	padding: 12px 16px;
	display: flex;
	justify-content: space-between;
	align-items: center;
	cursor: pointer;
	user-select: none;
	background: white;
	border: none;
	text-align: left;

	h1 {
		color: #5a6d80;
		font-weight: 500;
		font-size: 14px;
	}

	&:hover {
		background: #f3f4f6;
	}

	&:focus-visible {
		outline: 2px solid #6b7280;
		outline-offset: -2px;
	}
`;

export const UserItem = styled.div`
	padding: 12px 16px;
	display: flex;
	align-items: center;
	gap: 12px;
	border-bottom: 1px solid #eee;

	&:last-child {
		border-bottom: none;
	}
`;

export const Avatar = styled.div`
	width: 40px;
	height: 40px;
	border-radius: 50%;
	overflow: hidden;
	background: #f0f0f0;

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
`;

export const UserInfo = styled.div`
	flex: 1;
`;

export const UserName = styled.div`
	font-weight: 500;
	color: #333;
`;

export const UserEmail = styled.div`
	color: #666;
	font-size: 14px;
`;
