import { defineConfig } from "vite"
import monkey from "vite-plugin-monkey"
import metadata from "./package.json" with { type: "json" }

export default defineConfig({
	plugins: [
		monkey({
			entry: "src/main.ts",
			userscript: {
				name: "YouTube Disable Playlist Resume",
				namespace: "antoniszymanski",
				author: metadata.author.name,
				version: metadata.version,
				license: metadata.license,
				description: metadata.description,
				homepageURL: metadata.repository.url,
				match: ["https://www.youtube.com/*"],
			},
		}),
	],
})
