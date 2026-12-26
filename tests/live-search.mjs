import { test } from "node:test";
import assert from "node:assert/strict";
import * as searchLiterature from "../tools/search-literature.js";

// Run separately from CI so an upstream outage cannot break the offline suite.
test("search_literature (read) hits real sources without network ctx", async () => {
	const result = await searchLiterature.execute({ query: "emotion regulation", perSource: 2 }, {});
	assert.match(result.content[0].text, /匹配文献/, result.content[0].text);
	assert.ok(result.details.total > 0);
	assert.ok(result.details.results[0].title);
});
