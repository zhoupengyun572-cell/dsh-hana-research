// Client half of dsh-hana-research — hand-written bundle in the exact
// factory-CJS format the browser module loader expects.
// P1: sidebar entry (sidebar.footer.action) + full-screen overlay iframe host
// (shell.overlay) for the ported literature/projects pages, plus a
// settings.section health panel.
// 注册 id 必须与 client-modules graph row 的 id（安装包名）一致：
// junction 开发安装是 "@local/dsh-hana-research"，npm 正式安装是 "dsh-hana-research"。
// 壳的 boot manifest（__DSH_BOOT__.entries）按 url 列出每个 client bundle 的 id，
// 这里按自己的包名反查，兼容两种安装形态（注入执行下 currentScript 不可用）。
var hanaPluginIds = (function () {
	var fallback = { id: "dsh-hana-research" };
	try {
		var boot = (typeof window !== "undefined" && window.__DSH_BOOT__) || null;
		var entries = boot && Array.isArray(boot.entries) ? boot.entries : [];
		var ids = [];
		for (var i = 0; i < entries.length; i += 1) {
			var entry = entries[i];
			if (entry && typeof entry.url === "string" && entry.url.indexOf("dsh-hana-research/client.js") !== -1 && ids.indexOf(entry.id) === -1) {
				ids.push(entry.id);
			}
		}
		return ids.length ? ids : [fallback.id];
	} catch {
		return [fallback.id];
	}
})();
for (var __hanaIdIndex = 0; __hanaIdIndex < hanaPluginIds.length; __hanaIdIndex += 1) {
window.__ModuleLoader__.load({
	id: hanaPluginIds[__hanaIdIndex],
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

		var react = require("react");

		// ── 入口按钮 ↔ overlay 宿主之间的共享状态（模块级订阅） ──
		var overlayListeners = [];
		var overlayState = { open: false, page: "literature" };
		function setOverlay(next) {
			overlayState = next;
			overlayListeners.forEach(function (fn) { fn(); });
		}
		function subscribeOverlay(fn) {
			overlayListeners.push(fn);
			return function () {
				overlayListeners = overlayListeners.filter(function (f) { return f !== fn; });
			};
		}
		function useOverlay() {
			var useState = react.useState;
			var useEffect = react.useEffect;
			var [state, setState] = useState(overlayState);
			useEffect(function () {
				return subscribeOverlay(function () { setState(overlayState); });
			}, []);
			return state;
		}

		// ── 研究界面 → 当前 Agent 输入框：只填入草稿，不自动发送 ──
		function ResearchComposerBridge(props) {
			var useState = react.useState;
			var useEffect = react.useEffect;
			var [notice, setNotice] = useState(null);
			var draft = props && props.input ? props.input.draft : "";
			var inputActions = props && props.inputActions;
			useEffect(function () {
				if (!inputActions) return;
				var clearTimer = null;
				function receive(event) {
					if (event.origin !== window.location.origin) return;
					var message = event.data;
					if (!message || message.type !== "hana-research.agent-handoff") return;
					var prompt = String(message.prompt || "").trim();
					if (!prompt) return;
					try {
						inputActions.setDraft(draft && draft.trim() ? draft.trimEnd() + "\n\n" + prompt : prompt);
						if (message.requestId && event.source && event.source.postMessage) {
							event.source.postMessage({
								type: "hana-research.agent-handoff-ack",
								requestId: message.requestId,
								ok: true
							}, event.origin);
						}
						setOverlay({ open: false, page: overlayState.page });
						setNotice(message.label || "研究上下文已加入输入框");
					} catch (error) {
						if (message.requestId && event.source && event.source.postMessage) {
							event.source.postMessage({
								type: "hana-research.agent-handoff-ack",
								requestId: message.requestId,
								ok: false,
								error: "无法写入 Agent 输入框"
							}, event.origin);
						}
						setNotice("交接失败，请重试");
						return;
					}
					if (clearTimer) window.clearTimeout(clearTimer);
					clearTimer = window.setTimeout(function () { setNotice(null); }, 4200);
					window.requestAnimationFrame(function () {
						var textarea = document.querySelector("textarea");
						if (textarea) {
							textarea.focus();
							textarea.setSelectionRange(textarea.value.length, textarea.value.length);
						}
					});
				}
				window.addEventListener("message", receive);
				return function () {
					window.removeEventListener("message", receive);
					if (clearTimer) window.clearTimeout(clearTimer);
				};
			}, [inputActions, draft]);
			if (!notice) return null;
			return react.createElement(
				"div",
				{ role: "status", style: { display: "flex", alignItems: "center", gap: "6px", padding: "3px 8px", color: "var(--dsw-alias-label-secondary)", fontSize: "11px" } },
				react.createElement("span", { style: { color: "var(--dsw-alias-accent, #9c4f33)" } }, "◆"),
				notice + " · 检查后发送"
			);
		}

		// ── 宿主页内样式表（overlay 顶栏与入场动效）──
		// 只注入一次；全部类名带 hr-overlay 前缀，避免与宿主样式互相污染。
		// 动效遵循宿主 prefers-reduced-motion：用户关闭动效时直接静态呈现。
		function ensureHostStyles() {
			if (typeof document === "undefined") return;
			if (document.getElementById("hana-research-host-styles")) return;
			var style = document.createElement("style");
			style.id = "hana-research-host-styles";
			style.textContent = [
				// 动效与宿主保持一致：160ms / cubic-bezier(.4,0,.2,1)。
				"@keyframes hrOverlayIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}",
				".hr-overlay{animation:hrOverlayIn 160ms cubic-bezier(.4,0,.2,1) both}",
				".hr-overlay__bar{flex:none}",
				// 拖动区内的元素必须显式声明可点击，否则整条顶栏会被当成窗口拖动条。
				".hr-overlay__bar,.hr-overlay__exit,.hr-overlay__tab,.hr-entry{-webkit-app-region:no-drag}",
				".hr-overlay__exit{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:8px;",
				"border:1px solid var(--dsw-alias-border-l2,rgba(128,128,128,.28));background:transparent;",
				"color:var(--dsw-alias-label-primary);font-size:13px;line-height:1.2;cursor:pointer;",
				"transition:background 160ms cubic-bezier(.4,0,.2,1),border-color 160ms cubic-bezier(.4,0,.2,1)}",
				".hr-overlay__exit:hover{background:var(--dsw-alias-bg-layer-2,rgba(128,128,128,.15))}",
				".hr-overlay__exit:active{background:var(--dsw-alias-bg-layer-1,rgba(128,128,128,.2))}",
				".hr-overlay__exit:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-brand-primary,#9c4f33));",
				"outline-offset:2px}",
				".hr-overlay__exit-icon{font-size:14px;line-height:1}",
				".hr-overlay__divider{width:1px;height:16px;margin:0 4px;",
				"background:var(--dsw-alias-border-l2,rgba(128,128,128,.28))}",
				".hr-overlay__tab{padding:5px 14px;border-radius:8px;border:none;cursor:pointer;font-size:13px;",
				"background:transparent;color:var(--dsw-alias-label-secondary);",
				"transition:background 160ms cubic-bezier(.4,0,.2,1),color 160ms cubic-bezier(.4,0,.2,1)}",
				".hr-overlay__tab:hover{color:var(--dsw-alias-label-primary);",
				"background:var(--dsw-alias-bg-layer-2,rgba(128,128,128,.10))}",
				".hr-overlay__tab.is-active{font-weight:600;background:#e5efff;color:#174ec1}",
				".hr-overlay__tab:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-brand-primary,#9c4f33));",
				"outline-offset:2px}",
				".hr-overlay__hint{margin-left:auto;color:var(--dsw-alias-label-secondary,rgba(128,128,128,.8));",
				"font-size:11px;opacity:.75}",
				"@media (max-width:720px){.hr-overlay__hint{display:none}.hr-overlay__bar{padding-inline:8px!important}.hr-overlay__tab{padding-inline:8px}}",
				"@media (prefers-reduced-motion:reduce){.hr-overlay{animation:none}",
				".hr-overlay__exit,.hr-overlay__tab,.hr-entry{transition:none}}",
				// 侧栏入口：与宿主侧栏条目同构（hover / active / focus 三态齐全）。
				".hr-entry{display:flex;align-items:center;gap:8px;width:100%;padding:7px 12px;border-radius:8px;",
				"border:1px solid transparent;background:transparent;cursor:pointer;font-size:13px;text-align:left;",
				"color:var(--dsw-alias-label-secondary);",
				"transition:background 160ms cubic-bezier(.4,0,.2,1),color 160ms cubic-bezier(.4,0,.2,1)}",
				".hr-entry:hover{background:var(--dsw-alias-bg-layer-2,rgba(128,128,128,.12));",
				"color:var(--dsw-alias-label-primary)}",
				".hr-entry.is-active{background:var(--dsw-alias-bg-layer-2,rgba(128,128,128,.16));",
				"color:var(--dsw-alias-label-primary)}",
				".hr-entry:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-brand-primary,#9c4f33));",
				"outline-offset:2px}",
				".hr-entry__icon{font-size:14px;line-height:1}"
			].join("");
			document.head.appendChild(style);
		}

		// ── 侧栏底部入口：打开科研工作区 ──
		function ResearchEntry() {
			var overlay = useOverlay();
			var active = overlay.open;
			ensureHostStyles();
			return react.createElement(
				"button",
				{
					type: "button",
					className: "hr-entry" + (active ? " is-active" : ""),
					"aria-pressed": active ? "true" : "false",
					onClick: function () { setOverlay({ open: !active, page: "literature" }); },
					title: "文献中心 / 项目库（Hana Research）"
				},
				react.createElement(
					"span",
					{ className: "hr-entry__icon", "aria-hidden": "true" },
					"📚"
				),
				react.createElement("span", null, "科研")
			);
		}

		// ── 全屏 overlay：iframe 承载文献中心 / 项目库页面 ──
		function ResearchOverlay() {
			var overlay = useOverlay();
			var iframeRef = react.useRef(null);
			var barRef = react.useRef(null);
			var useEffect = react.useEffect;
			var useState = react.useState;
			var isElectron = typeof navigator !== "undefined" && /Electron/i.test(String(navigator.userAgent || ""));
			var desktopShell = !!window.dshDesktop || isElectron;
			// 桌面壳标题栏高度：默认按壳层预估，随后由遮挡探测校正（见下）。
			var initialChrome = desktopShell ? 64 : 0;
			var chromeState = useState(initialChrome);
			var chromeTop = chromeState[0];
			var setChromeTop = chromeState[1];

			// 遮挡探测：顶栏位置若被壳层元素盖住（点击到不了按钮），自动继续下移。
			// 比 UA 判断可靠——不依赖桌面壳是否设置 dshDesktop，也不依赖 Electron UA 字样。
			useEffect(function () {
				if (!overlay.open) return;
				var el = barRef.current;
				if (!el || typeof document === "undefined" || !document.elementFromPoint) return;
				function probe() {
					var rect = el.getBoundingClientRect();
					if (!rect || !rect.height) return;
					var hit = document.elementFromPoint(rect.left + Math.min(40, rect.width / 2), rect.top + rect.height / 2);
					if (hit && hit !== el && !el.contains(hit)) {
						setChromeTop(chromeTop + 64);
					}
				}
				var raf = window.requestAnimationFrame ? window.requestAnimationFrame(probe) : probe();
				return function () {
					if (window.cancelAnimationFrame && typeof raf === "number") window.cancelAnimationFrame(raf);
				};
			}, [overlay.open, chromeTop]);

			// 关闭路径（三选一都能用）：
			// 1) 顶栏「← 关闭」按钮；
			// 2) 同源 iframe 内部顶栏的关闭按钮 → postMessage 回父页面；
			// 3) Esc（父文档与 iframe 内都挂监听，焦点在 iframe 里时按键不冒泡到父文档）。
			useEffect(function () {
				if (!overlay.open) return;
				function close() {
					setOverlay({ open: false, page: overlay.page });
				}
				function escHandler(e) {
					if (e.key === "Escape" && !e.defaultPrevented && !e.isComposing) {
						e.preventDefault();
						close();
					}
				}
				function closeMessage(event) {
					if (event.origin !== window.location.origin) return;
					var data = event.data;
					if (!data || data.type !== "hana-research.overlay-close") return;
					close();
				}
				window.addEventListener("keydown", escHandler);
				window.addEventListener("message", closeMessage);
				var frame = iframeRef.current;
				function attachFrame() {
					var win = iframeRef.current && iframeRef.current.contentWindow;
					if (win) win.addEventListener("keydown", escHandler);
				}
				if (frame) {
					if (frame.contentWindow) attachFrame();
					frame.addEventListener("load", attachFrame);
				}
				return function () {
					window.removeEventListener("keydown", escHandler);
					window.removeEventListener("message", closeMessage);
					var win = iframeRef.current && iframeRef.current.contentWindow;
					if (win) win.removeEventListener("keydown", escHandler);
					if (frame) frame.removeEventListener("load", attachFrame);
				};
			}, [overlay.open, overlay.page]);

			if (!overlay.open) return null;
			var PAGES = {
				literature: { label: "文献中心", url: "/ui/hana-research/literature" },
				projects: { label: "项目库", url: "/ui/hana-research/projects" },
			};
			var page = PAGES[overlay.page] || PAGES.literature;
			// 桌面壳在网页内容之上自绘标题栏（左侧「应用/编辑」菜单、右侧窗口按钮），
			// 且该条带属于窗口拖动区。插件 overlay 若从 y=0 铺满，顶栏就会被壳层压住、
			// 按钮点不动（只剩 Esc 可用）。桌面壳下整体下移让出标题栏，并由上面的
			// 遮挡探测在必要时继续校正；交互元素另加 -webkit-app-region: no-drag。
			ensureHostStyles();
			var barStyle = {
				display: "flex", alignItems: "center", gap: "6px",
				padding: desktopShell ? "8px 152px 8px 14px" : "8px 14px",
				borderBottom: "1px solid var(--dsw-alias-border-l2, rgba(128,128,128,.25))",
				background: "var(--dsw-alias-bg-base, #1a1a1a)",
				flex: "none"
			};
			return react.createElement(
				"div",
				{
					className: "hr-overlay",
					role: "dialog",
					"aria-modal": "true",
					"aria-label": "Hana Research 研究工作区",
					style: {
						// 宿主 shell.overlay 层是 click-through（pointer-events:none，会继承），
						// 必须显式接管指针事件，否则整层（含 iframe）点击穿透、项目库按钮无反应。
						position: "fixed", inset: 0, zIndex: 9990, pointerEvents: "auto",
						paddingTop: chromeTop + "px",
						display: "flex", flexDirection: "column",
						background: "var(--dsw-alias-bg-base, #1a1a1a)"
					}
				},
				react.createElement(
					"div",
					{ className: "hr-overlay__bar", style: barStyle, ref: barRef },
					react.createElement(
						"button",
						{
							type: "button",
							className: "hr-overlay__exit",
							title: "关闭科研工作区（Esc）",
							"aria-label": "关闭科研工作区",
							onClick: function () { setOverlay({ open: false, page: overlay.page }); }
						},
						react.createElement("span", { className: "hr-overlay__exit-icon", "aria-hidden": "true" }, "←"),
						"关闭"
					),
					react.createElement("span", { className: "hr-overlay__divider", "aria-hidden": "true" }),
					Object.keys(PAGES).map(function (key) {
						return react.createElement(
							"button",
							{
								key: key,
								type: "button",
								"data-hana-page": key,
								className: "hr-overlay__tab" + (overlay.page === key ? " is-active" : ""),
								"aria-current": overlay.page === key ? "page" : undefined,
								onClick: function () { setOverlay({ open: true, page: key }); }
							},
							PAGES[key].label
						);
					}),
					react.createElement("span", { className: "hr-overlay__hint", "aria-hidden": "true" }, "Esc 也可关闭")
				),
				react.createElement("iframe", {
					ref: iframeRef,
					src: page.url,
					title: page.label,
					style: { flex: 1, border: "none", width: "100%", background: "var(--dsw-alias-bg-base, #1a1a1a)" }
				})
			);
		}

		// ── 设置页：数据层健康状态 + 工作区入口 ──
		function ResearchPanel() {
			var useState = react.useState;
			var useEffect = react.useEffect;
			var [health, setHealth] = useState(null);
			var [error, setError] = useState(null);

			useEffect(function () {
				fetch("/api/hana-research/health")
					.then(function (r) { return r.json(); })
					.then(setHealth)
					.catch(function (e) { setError(String((e && e.message) || e)); });
			}, []);

			var noteStyle = { color: "var(--dsw-alias-label-tertiary)", fontSize: "12px", margin: "0 0 10px", lineHeight: "18px" };
			var cardStyle = {
				marginTop: "8px", padding: "10px 12px", borderRadius: "10px",
				border: "1px solid var(--dsw-alias-border-l2)",
				background: "var(--dsw-alias-fill-l2)",
				color: "var(--dsw-alias-label-primary)", fontSize: "13px", lineHeight: "20px"
			};
			var buttonStyle = {
				marginTop: "10px", marginRight: "8px", padding: "6px 14px", borderRadius: "8px",
				border: "none", background: "var(--dsw-alias-button-floating-fill, rgba(128,128,128,.2))",
				color: "var(--dsw-alias-label-primary)", fontSize: "13px", cursor: "pointer"
			};

			return react.createElement(
				"div",
				{ style: { maxWidth: "640px" } },
				react.createElement("p", { style: noteStyle }, "Hana Research：文献检索、期刊追踪、项目库与 PDF 阅读。"),
				error
					? react.createElement("p", { style: cardStyle }, "宿主未响应：" + error)
					: health
						? react.createElement(
							"div",
							{ style: cardStyle },
							"数据层已就绪 · schema v" + health.schemaVersion + " · 项目 " + health.projects + " 个 · 文献 " + health.papers + " 篇 · " + health.dbPath
						)
						: react.createElement("p", { style: cardStyle }, "检查中…"),
				react.createElement(
					"button",
					{ style: buttonStyle, onClick: function () { setOverlay({ open: true, page: "literature" }); } },
					"打开文献中心"
				),
				react.createElement(
					"button",
					{ style: buttonStyle, onClick: function () { setOverlay({ open: true, page: "projects" }); } },
					"打开项目库"
				)
			);
		}

		// ── 对话内嵌卡片：研究工具调用 → iframe 卡片（tool.call.toolview） ──
		function ResearchCardView(props) {
			var block = props && props.block;
			var toolName = props && props.toolName;
			var src = null;
			var label = "";
			try {
				var args = block && block.arguments ? JSON.parse(block.arguments) : {};
				if (toolName === "hana_research_search_literature") {
					src = "/ui/hana-research/cards/search-results" + (args && args.query ? "?q=" + encodeURIComponent(String(args.query)) : "");
					label = "全网学术检索结果";
				} else if (toolName === "hana_research_report_journal_updates") {
					src = "/ui/hana-research/cards/journal-updates";
					label = "期刊更新";
				} else if (toolName === "hana_research_list_research_projects") {
					src = "/ui/hana-research/cards/project-overview";
					label = "项目概览";
				} else if (toolName === "hana_research_get_project_brief") {
					src = "/ui/hana-research/cards/project-brief" + (args && args.projectId ? "?projectId=" + encodeURIComponent(String(args.projectId)) : "");
					label = "项目研究简报";
				}
			} catch (e) { /* arguments 解析失败时静默降级 */ }
			if (!src) return null;
			return react.createElement(
				"div",
				{
					style: {
						border: "1px solid var(--dsw-alias-border-l2, rgba(128,128,128,.3))",
						borderRadius: "10px", overflow: "hidden", margin: "6px 0"
					}
				},
				react.createElement("iframe", {
					src: src,
					title: label,
					style: {
						width: "100%", height: "360px", border: "none", display: "block",
						background: "var(--dsw-alias-bg-base, #1a1a1a)"
					}
				})
			);
		}

		var inject = ["slots"];

		function apply(ctx) {
			ctx.slots.inject("sidebar.footer.action", function () {
				return ctx.slots.register(
					{ name: "sidebar.footer.action", id: "hana-research-entry", order: 510, label: "科研" },
					ResearchEntry
				);
			});
			ctx.slots.inject("shell.overlay", function () {
				return ctx.slots.register(
					{ name: "shell.overlay", id: "hana-research-overlay", order: 100 },
					ResearchOverlay
				);
			});
			ctx.slots.inject("conversation.input.dock", function () {
				return ctx.slots.register(
					{
						name: "conversation.input.dock",
						id: "hana-research-agent-bridge",
						order: 420,
						label: "研究上下文",
						inject: function (sessionId) {
							try {
								var sessions = ctx.get("sessions");
								var conversation = ctx.get("conversation");
								var scoped = sessions && sessions.scope(sessionId);
								var shell = scoped && conversation && conversation.input && conversation.input.for(scoped);
								return { inputActions: shell && shell.actions };
							} catch (error) {
								return { inputActions: null };
							}
						}
					},
					ResearchComposerBridge
				);
			});
			// 对话卡片：按工具名注册 iframe 卡片视图
			["hana_research_search_literature", "hana_research_report_journal_updates", "hana_research_list_research_projects", "hana_research_get_project_brief"].forEach(function (name) {
				ctx.slots.inject("tool.call.toolview", function () {
					return ctx.slots.register({ name: "tool.call.toolview", key: name }, ResearchCardView);
				});
			});
			ctx.slots.inject("settings.section", function () {
				return ctx.slots.register(
					{ name: "settings.section", id: "hana-research", order: 510, label: "科研（Hana Research）" },
					ResearchPanel
				);
			});
		}

		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
}

//# sourceMappingURL=client.js.map
