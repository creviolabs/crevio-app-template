import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { JsonLd } from "../components/json-ld";

test("merchant text cannot close the JSON-LD script", () => {
	const headline = "</script><script>alert(1)</script> & \u2028\u2029 >";
	const html = renderToStaticMarkup(<JsonLd data={{ headline }} />);
	const body = html.slice(html.indexOf(">") + 1, html.lastIndexOf("</script>"));

	expect(body).not.toMatch(/[<>&\u2028\u2029]/);
	expect(JSON.parse(body).headline).toBe(headline);
});
