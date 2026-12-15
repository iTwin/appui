import { n as __esmMin } from "./rolldown-runtime-BBkY96n8.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D8PP2Fyr.js";
import { Bc as Input, Vc as init_Input, ar as InputStatus, rr as InputLabel, yn as init_core_react } from "./components-react-LcMi1G7A.js";
import { r as init_Decorators, t as AppUiDecorator } from "./Decorators-nkiTS5h5.js";
// src/deprecated/InputLabel.stories.tsx
var import_jsx_runtime, meta, Basic, Status, __namedExportsOrder;
function init_InputLabel_stories() {
	return (init_InputLabel_stories = __esmMin((() => {
		init_core_react();
		init_Input();
		init_Decorators();
		import_jsx_runtime = require_jsx_runtime();
		meta = {
			title: "Deprecated/InputLabel",
			component: InputLabel,
			tags: ["autodocs"],
			decorators: [AppUiDecorator],
			args: {
				label: "Label",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {})
			}
		};
		Basic = {};
		Status = { args: { status: InputStatus.Success } };
		__namedExportsOrder = ["Basic", "Status"];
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
		Status.parameters = {
			...Status.parameters,
			docs: {
				...Status.parameters?.docs,
				source: {
					originalSource: "{\n  args: {\n    status: InputStatus.Success\n  }\n}",
					...Status.parameters?.docs?.source
				}
			}
		};
	})))();
}
init_InputLabel_stories();
export { Basic, Status, __namedExportsOrder, meta as default };
