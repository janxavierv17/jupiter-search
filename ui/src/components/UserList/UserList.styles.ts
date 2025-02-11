import styled from "styled-components";
import { IsOpenProp, IsSelectedProp } from "../types";

export const List = styled.div<IsOpenProp>`
	display: ${({ isOpen }) => (isOpen ? "block" : "none")};
	background: white;
`;

export const UserItem = styled.div<IsSelectedProp>`
	padding: 12px 16px;
	display: flex;
	align-items: center;
	gap: 12px;
	border-bottom: 1px solid #eee;
	background-color: ${({ isSelected }) => (isSelected ? "#F4F1FD" : "white")};
	color: ${({ isSelected }) => (isSelected ? "#6B46EF" : "white")};
	transition: background-color 0.3s ease;

	&:hover {
		background-color: #f2f5f7;
	}

	&:last-child {
		border-bottom: none;
	}

	p {
		color: ${({ isSelected }) => (isSelected ? "#6B46EF" : "#20374B")};
		font-weight: 500;
		margin: 0;
	}

	p:nth-child(2) {
		color: ${({ isSelected }) => (isSelected ? "#6B46EF" : "#5A6D80")};
		font-size: 13px;
		font-weight: 400;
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
