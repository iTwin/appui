---
"@itwin/appui-react": patch
---

Make the deprecated `ToolbarActionItem.icon`, `ContentProps.classId` and `PopupInfo.parentDocument` properties optional, so callers using `iconNode`, `content` and `parent` no longer need placeholder values.
