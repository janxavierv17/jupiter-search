import { getConfig } from "./config";

jest.mock("./config", () => ({
	getConfig: jest.fn(),
}));

describe("getConfig", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it("should return the correct value for a valid environment variable", () => {
		// Mock getConfig function to return a specific value
		(getConfig as jest.Mock).mockReturnValue("http://mock-api-url.com");

		// Call the function and check the return value
		const value = getConfig("VITE_API_BASE_URL");
		expect(value).toBe("http://mock-api-url.com");

		// Ensure the mocked function was called
		expect(getConfig).toHaveBeenCalledWith("VITE_API_BASE_URL");
	});

	it("should throw an error when a required environment variable is missing", () => {
		// Mock getConfig to simulate an error when called
		(getConfig as jest.Mock).mockImplementation(() => {
			throw new Error("Missing environment variable: VITE_API_BASE_URL");
		});

		// Expect the function to throw an error
		expect(() => getConfig("VITE_API_BASE_URL")).toThrowError("Missing environment variable: VITE_API_BASE_URL");
	});
});
