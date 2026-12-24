import { n as __esmMin } from "./rolldown-runtime-BBkY96n8.js";
import { O as DialogButtonType, r as init_appui_abstract } from "./Key.enum-xmLoyfHK.js";
import { r as init_Decorators, t as AppUiDecorator } from "./Decorators-B2y5RGhq.js";
import { n as init_Dialog, t as Dialog } from "./Dialog-C1yAfM1y.js";
// src/deprecated/Dialog.stories.tsx
var meta, Basic, __namedExportsOrder;
function init_Dialog_stories() {
	return (init_Dialog_stories = __esmMin((() => {
		init_Dialog();
		init_Decorators();
		init_appui_abstract();
		meta = {
			title: "Deprecated/Dialog",
			component: Dialog,
			tags: ["autodocs"],
			decorators: [AppUiDecorator]
		};
		Basic = { args: {
			opened: true,
			title: "Title",
			children: "Content",
			buttonCluster: [{
				type: DialogButtonType.Cancel,
				onClick: () => void 0,
				label: "Cancel"
			}, {
				type: DialogButtonType.OK,
				onClick: () => void 0,
				label: "OK"
			}]
		} };
		__namedExportsOrder = ["Basic"];
		Basic.parameters = {
			...Basic.parameters,
			docs: {
				...Basic.parameters?.docs,
				source: {
					originalSource: "{\n  args: {\n    opened: true,\n    title: \"Title\",\n    children: \"Content\",\n    buttonCluster: [{\n      type: DialogButtonType.Cancel,\n      onClick: () => undefined,\n      label: \"Cancel\"\n    }, {\n      type: DialogButtonType.OK,\n      onClick: () => undefined,\n      label: \"OK\"\n    }]\n  }\n}",
					...Basic.parameters?.docs?.source
				}
			}
		};
	})))();
}
init_Dialog_stories();
export { Basic, __namedExportsOrder, meta as default };
