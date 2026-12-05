const UNSAFE_IN_SCRIPT = /[<>&\u2028\u2029]/g;

function escapeForScript(json: string) {
	return json.replace(
		UNSAFE_IN_SCRIPT,
		(char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`,
	);
}

// Structured data for search and AI answer engines. Add one per fact a page
// states (LocalBusiness, Service, FAQPage, Review…); validate at
// https://validator.schema.org.
export function JsonLd({ data }: { data: Record<string, unknown> }) {
	return (
		<script
			type="application/ld+json"
			// biome-ignore lint/security/noDangerouslySetInnerHtml: `<`, `>` and `&` are escaped, so merchant text can't close the tag
			dangerouslySetInnerHTML={{
				__html: escapeForScript(JSON.stringify(data)),
			}}
		/>
	);
}

export function BreadcrumbJsonLd({
	items,
}: {
	items: Array<{ name: string; url: string }>;
}) {
	return (
		<JsonLd
			data={{
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement: items.map((item, i) => ({
					"@type": "ListItem",
					position: i + 1,
					name: item.name,
					item: item.url,
				})),
			}}
		/>
	);
}
