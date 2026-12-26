import test from "node:test";
import assert from "node:assert/strict";

function makeReact() {
	return {
		createElement(type, props, ...children) {
			return { type, props: props || {}, children };
		},
		useEffect() {},
		useRef(initial) { return { current: initial }; },
		useState(initial) { return [initial, () => {}]; },
	};
}

async function renderOpenOverlay(desktop) {
	const components = new Map();
	const react = makeReact();
	globalThis.window = {
		...(desktop ? { dshDesktop: { minimize() {}, maximize() {}, close() {} } } : {}),
		__ModuleLoader__: {
			load(definition) {
				const client = definition.factory((name) => {
					if (name === "react") return react;
					throw new Error(`Unexpected client dependency: ${name}`);
				});
				client.apply({
					slots: {
						inject(_name, install) { install(); },
						register(definition, component) {
							if (definition.id) components.set(definition.id, component);
							return () => {};
						},
					},
				});
			},
		},
	};

	await import(`../lib/client.js?desktop=${desktop}&run=${Date.now()}-${Math.random()}`);
	const Entry = components.get("hana-research-entry");
	const Overlay = components.get("hana-research-overlay");
	assert.ok(Entry && Overlay, "client registers entry and overlay components");
	Entry().props.onClick();
	const root = Overlay();
	assert.ok(root, "entry opens the research overlay");
	return root;
}

test("overlay keeps its content below the desktop shell title bar", async () => {
	// 桌面壳自绘标题栏（应用/编辑菜单 + 窗口按钮）压在网页之上且属于拖动区：
	// overlay 必须整体下移让位，否则顶栏按钮点不动，只剩 Esc。
	const desktopRoot = await renderOpenOverlay(true);
	assert.equal(desktopRoot.props.style.paddingTop, "64px");
	assert.equal(desktopRoot.children[0].props.style.padding, "8px 152px 8px 14px");

	const browserRoot = await renderOpenOverlay(false);
	assert.equal(browserRoot.props.style.paddingTop, "0px");
	assert.equal(browserRoot.children[0].props.style.padding, "8px 14px");
});

test("overlay exposes an always-reachable exit control on the left", async () => {
	// 宿主 caption 控件（最小化/关闭）盖在 overlay 右边缘之上，贴右的退出按钮会被
	// 遮住而只剩 Esc 可用。约定：退出入口是顶栏第一个元素，且不靠 inline 样式定位。
	for (const desktop of [true, false]) {
		const root = await renderOpenOverlay(desktop);
		const toolbar = root.children[0];
		const exit = toolbar.children[0];
		assert.equal(exit.type, "button", "first toolbar child must be the exit button");
		assert.equal(exit.props.className, "hr-overlay__exit");
		assert.equal(exit.props["aria-label"], "关闭科研工作区");
		assert.equal(exit.props.title, "关闭科研工作区（Esc）");
		assert.equal(exit.props.style, undefined, "exit control must not be positioned by inline style");
		assert.equal(typeof exit.props.onClick, "function");
	}
});

test("overlay marks the active tab and keeps Esc documented", async () => {
	const root = await renderOpenOverlay(true);
	const toolbar = root.children[0];
	const flat = toolbar.children.flat();
	const tabs = flat.filter((child) => child && child.props && typeof child.props.className === "string" && child.props.className.indexOf("hr-overlay__tab") === 0);
	assert.equal(tabs.length, 2, "both workspace tabs render");
	assert.equal(tabs.filter((tab) => tab.props["aria-current"] === "page").length, 1, "exactly one tab is current");
	const hint = flat[flat.length - 1];
	assert.equal(hint.props.className, "hr-overlay__hint");
	assert.match(hint.children.join(""), /Esc/);
});

test("agent handoff bridge resolves the current session input actions and acknowledges writes", async () => {
	const registrations = new Map();
	const listeners = new Map();
	const drafts = [];
	const acknowledgements = [];
	const shell = { actions: { setDraft(value) { drafts.push(value); } } };
	const scoped = { id: "session-1" };
	const react = {
		...makeReact(),
		useEffect(effect) { effect(); },
	};
	globalThis.document = { querySelector() { return null; } };
	globalThis.window = {
		location: { origin: "http://127.0.0.1:6857" },
		requestAnimationFrame(callback) { callback(); },
		setTimeout() { return 1; },
		clearTimeout() {},
		addEventListener(type, listener) { listeners.set(type, listener); },
		removeEventListener(type, listener) {
			if (listeners.get(type) === listener) listeners.delete(type);
		},
		__ModuleLoader__: {
			load(definition) {
				const client = definition.factory((name) => {
					if (name === "react") return react;
					throw new Error(`Unexpected client dependency: ${name}`);
				});
				client.apply({
					get(name) {
						if (name === "sessions") return { scope(id) { assert.equal(id, "session-1"); return scoped; } };
						if (name === "conversation") return { input: { for(value) { assert.equal(value, scoped); return shell; } } };
						return null;
					},
					slots: {
						inject(_name, install) { install(); },
						register(options, component) {
							if (options.id) registrations.set(options.id, { options, component });
							return () => {};
						},
					},
				});
			},
		},
	};

	await import(`../lib/client.js?handoff=${Date.now()}-${Math.random()}`);
	const bridge = registrations.get("hana-research-agent-bridge");
	assert.ok(bridge, "client registers the Agent handoff bridge");
	assert.equal(bridge.options.name, "conversation.input.dock");
	const injected = bridge.options.inject("session-1");
	assert.equal(injected.inputActions, shell.actions);
	bridge.component({ input: { draft: "已有草稿" }, ...injected });

	listeners.get("message")({
		origin: window.location.origin,
		data: { type: "hana-research.agent-handoff", requestId: "req-1", prompt: "阅读上下文" },
		source: { postMessage(message, origin) { acknowledgements.push({ message, origin }); } },
	});
	assert.deepEqual(drafts, ["已有草稿\n\n阅读上下文"]);
	assert.equal(acknowledgements[0].origin, window.location.origin);
	assert.deepEqual(acknowledgements[0].message, {
		type: "hana-research.agent-handoff-ack",
		requestId: "req-1",
		ok: true,
	});
});
