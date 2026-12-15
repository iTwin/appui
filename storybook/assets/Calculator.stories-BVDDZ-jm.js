import { n as __esmMin } from "./rolldown-runtime-BBkY96n8.js";
import { lt as Calculator, t as init_appui_react } from "./appui-react-B_O3AqSe.js";
import { r as init_Decorators, t as AppUiDecorator } from "./Decorators-nkiTS5h5.js";
// src/components/Calculator.stories.tsx
var action, meta, Default, __namedExportsOrder;
function init_Calculator_stories() {
	return (init_Calculator_stories = __esmMin((() => {
		init_appui_react();
		init_Decorators();
		({action} = __STORYBOOK_MODULE_ACTIONS__);
		meta = {
			title: "Components/Calculator",
			component: Calculator,
			tags: ["autodocs"],
			decorators: [AppUiDecorator]
		};
		Default = { args: {
			engine: void 0,
			onOk: action("onOk"),
			onCancel: action("onCancel")
		} };
		__namedExportsOrder = ["Default"];
		Default.parameters = {
			...Default.parameters,
			docs: {
				...Default.parameters?.docs,
				source: {
					originalSource: "{\n  args: {\n    engine: undefined!,\n    // set via defaultProps\n    onOk: action(\"onOk\"),\n    onCancel: action(\"onCancel\")\n  }\n}",
					...Default.parameters?.docs?.source
				}
			}
		};
	})))();
}
init_Calculator_stories();
export { Default, __namedExportsOrder, meta as default };
