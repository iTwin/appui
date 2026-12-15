import { n as __esmMin } from "./rolldown-runtime-BBkY96n8.js";
import { r as init_Decorators, t as AppUiDecorator } from "./Decorators-nkiTS5h5.js";
import { n as init_LoadingSpinner, t as LoadingSpinner } from "./LoadingSpinner-C6x6ZVEc.js";
// src/deprecated/LoadingSpinner.stories.tsx
var meta, Basic, __namedExportsOrder;
function init_LoadingSpinner_stories() {
	return (init_LoadingSpinner_stories = __esmMin((() => {
		init_LoadingSpinner();
		init_Decorators();
		meta = {
			title: "Deprecated/LoadingSpinner",
			component: LoadingSpinner,
			tags: ["autodocs"],
			decorators: [AppUiDecorator]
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
init_LoadingSpinner_stories();
export { Basic, __namedExportsOrder, meta as default };
