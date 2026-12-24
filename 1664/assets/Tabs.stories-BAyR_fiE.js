import { n as __esmMin } from "./rolldown-runtime-BBkY96n8.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D8PP2Fyr.js";
import { Br as init_esm, ks as Svg2D } from "./components-react-LcMi1G7A.js";
import { r as init_Decorators, t as AppUiDecorator } from "./Decorators-XlxjAdFS.js";
import { n as init_Tabs, t as Tabs } from "./Tabs-Bywmp2Tf.js";
// src/deprecated/Tabs.stories.tsx
var import_jsx_runtime, meta, Basic, __namedExportsOrder;
function init_Tabs_stories() {
	return (init_Tabs_stories = __esmMin((() => {
		init_Decorators();
		init_Tabs();
		init_esm();
		import_jsx_runtime = require_jsx_runtime();
		meta = {
			title: "Deprecated/Tabs",
			component: Tabs,
			tags: ["autodocs"],
			decorators: [AppUiDecorator],
			args: { labels: [
				{
					label: "Tab 1",
					tabId: "tab1",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg2D, {}),
					subLabel: "Sublabel 1",
					tooltip: "Tooltip 1"
				},
				"Tab 2",
				"Tab 3"
			] }
		};
		Basic = {};
		__namedExportsOrder = ["Basic"];
		Basic.parameters = {
			...Basic.parameters,
			docs: {
				...Basic.parameters?.docs,
				source: {
					originalSource: "{}",
					...Basic.parameters?.docs?.source
				}
			}
		};
	})))();
}
init_Tabs_stories();
export { Basic, __namedExportsOrder, meta as default };
