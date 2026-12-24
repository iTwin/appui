import { n as __esmMin } from "./rolldown-runtime-BBkY96n8.js";
import { r as init_Decorators, t as AppUiDecorator } from "./Decorators-XlxjAdFS.js";
import { n as init_LoadingStatus, t as LoadingStatus } from "./LoadingStatus-y-YWO4Q6.js";
// src/deprecated/LoadingStatus.stories.tsx
var meta, Basic, __namedExportsOrder;
function init_LoadingStatus_stories() {
	return (init_LoadingStatus_stories = __esmMin((() => {
		init_LoadingStatus();
		init_Decorators();
		meta = {
			title: "Deprecated/LoadingStatus",
			component: LoadingStatus,
			tags: ["autodocs"],
			decorators: [AppUiDecorator]
		};
		Basic = { args: {
			message: "Loading...",
			percent: 33
		} };
		__namedExportsOrder = ["Basic"];
		Basic.parameters = {
			...Basic.parameters,
			docs: {
				...Basic.parameters?.docs,
				source: {
					originalSource: "{\n  args: {\n    message: \"Loading...\",\n    percent: 33\n  }\n}",
					...Basic.parameters?.docs?.source
				}
			}
		};
	})))();
}
init_LoadingStatus_stories();
export { Basic, __namedExportsOrder, meta as default };
