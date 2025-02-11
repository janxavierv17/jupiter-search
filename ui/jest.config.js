export default {
	collectCoverage: true,
	testEnvironment: "jsdom",
	coveragePathIgnorePatterns: ["utils/config.ts"],
	transform: {
		"^.+\\.tsx?$": [
			"ts-jest",
			{
				diagnostics: {
					ignoreCodes: [1343],
				},
				astTransformers: {
					before: [
						{
							path: "node_modules/ts-jest-mock-import-meta",
							options: { metaObjectReplacement: { url: "https://www.url.com" } },
						},
					],
				},
			},
		],
	},
	moduleNameMapper: {
		"\\.(css|less|sass|scss)$": "identity-obj-proxy",
		"^.+\\.svg$": "jest-transformer-svg",
	},
	setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
};
