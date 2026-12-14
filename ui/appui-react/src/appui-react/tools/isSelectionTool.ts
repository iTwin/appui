/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as CoreFrontend from "@itwin/core-frontend";
import { SelectionTool } from "@itwin/core-frontend";

function getSelectionToolBase() {
  // SelectionTool and MultiIModelSelectionTool share SelectionToolBase.
  // Older versions of core-frontend do not export that base class, so
  // look it up at runtime instead of importing it directly.
  const base: unknown = Reflect.get(CoreFrontend, "SelectionToolBase");
  return typeof base === "function" ? base : SelectionTool;
}

/** Checks whether a tool instance or tool type belongs to the selection tool family. */
export function isSelectionTool(tool: unknown): boolean {
  const selectionToolBase = getSelectionToolBase();
  if (typeof tool === "function") {
    return (
      tool === selectionToolBase || tool.prototype instanceof selectionToolBase
    );
  }

  return tool instanceof selectionToolBase;
}
