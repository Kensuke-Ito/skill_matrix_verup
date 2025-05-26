// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
	production: true,
	systemID: "WorkGuideline",
	externalSystem: {
		help: { url: "https://lc-system-other-k.muratec.co.jp/la/csg/CSGManual.html" }
		, lang: [
			{ text: "日本語", value: "ja" }
			, { text: "English", value: "en" }
			, { text: "简体", value: "zh" }
			, { text: "繁體", value: "zw" }
		]
	},
	contextPath : "./",
	//contextPath : "",
};
