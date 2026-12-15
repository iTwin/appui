import { a as __toESM, n as __esmMin } from "./rolldown-runtime-BBkY96n8.js";
import { t as require_react } from "./react-DFfma2sl.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D8PP2Fyr.js";
import { Br as init_esm, Zi as SvgPlaceholder } from "./components-react-LcMi1G7A.js";
import { r as init_AppUiStory, t as AppUiStory } from "./AppUiStory-DKNk3hPI.js";
import { Mn as init_core_frontend, Un as IModelApp, rt as FrameworkAccuDraw, t as init_appui_react, tt as AccuDrawWidget, zn as CompassMode } from "./appui-react-B_O3AqSe.js";
import { i as init_Utils, t as createFrontstage } from "./Utils-Cx0G4I87.js";
// src/components/AccuDrawWidget.stories.tsx
function StoryWrapper(props) {
	import_react.useEffect(() => {
		IModelApp.accuDraw.setCompassMode(CompassMode.Rectangular);
		FrameworkAccuDraw.uiStateStorage = {
			...FrameworkAccuDraw.uiStateStorage,
			xIcon: "icon-placeholder",
			xIconNode: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SvgPlaceholder, {})
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: props.children });
}
var import_react, import_jsx_runtime, StoryDecorator, meta, Basic, __namedExportsOrder;
function init_AccuDrawWidget_stories() {
	return (init_AccuDrawWidget_stories = __esmMin((() => {
		import_react = /* @__PURE__ */ __toESM(require_react(), 1);
		init_appui_react();
		init_AppUiStory();
		init_Utils();
		init_core_frontend();
		init_esm();
		import_jsx_runtime = require_jsx_runtime();
		StoryDecorator = (Story) => {
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppUiStory, { frontstages: [createFrontstage({ content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryWrapper, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Story, {}) }) })] });
		};
		meta = {
			title: "Components/AccuDrawWidget",
			component: AccuDrawWidget,
			tags: ["autodocs"],
			decorators: [StoryDecorator]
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
init_AccuDrawWidget_stories();
export { Basic, __namedExportsOrder, meta as default };
