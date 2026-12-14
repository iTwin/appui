---
"@itwin/appui-react": patch
---

Support the selection tool family in `CoreTools.selectElementCommand` and `ToolbarItems.createSelectElement`. Clicking the Select toolbar button starts the default tool when `IModelApp.toolAdmin.defaultToolId` refers to a selection tool, and the button highlights while a selection tool is active. This includes sibling tools such as `MultiIModelSelectionTool` when the runtime exposes `SelectionToolBase`, while retaining compatibility with older `core-frontend` versions.
