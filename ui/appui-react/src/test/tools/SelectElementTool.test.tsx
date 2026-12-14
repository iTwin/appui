/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import { act, fireEvent, render } from "@testing-library/react";
import { ConditionalBooleanValue } from "@itwin/appui-abstract";
import {
  IModelApp,
  type InteractiveTool,
  PrimitiveTool,
  SelectionTool,
} from "@itwin/core-frontend";
import type * as CoreFrontend from "@itwin/core-frontend";
import {
  SyncUiEventDispatcher,
  SyncUiEventId,
  ToolbarComposer,
  ToolbarItems,
  ToolbarOrientation,
  ToolbarUsage,
} from "../../appui-react.js";

const selectionToolBaseMock = vi.hoisted(() => ({
  current: undefined as unknown,
}));

vi.mock("@itwin/core-frontend", async (importOriginal) => ({
  ...(await importOriginal<typeof CoreFrontend>()),
  get SelectionToolBase() {
    return selectionToolBaseMock.current;
  },
}));

// Model the shared base introduced after the installed core-frontend version.
abstract class MockSelectionToolBase extends PrimitiveTool {}

class CustomSelectionTool extends SelectionTool {
  public static override toolId = "Custom.MultiIModelSelect";
}

class CustomMultiIModelSelectionTool extends MockSelectionToolBase {
  public static override toolId = "Custom.MultiIModelSelectionTool";
  public override async onRestartTool(): Promise<void> {
    return this.exitTool();
  }
}

class CustomNonSelectionTool extends PrimitiveTool {
  public static override toolId = "Custom.NonSelectionTool";
  public override async onRestartTool(): Promise<void> {
    return this.exitTool();
  }
}

function renderSelectToolbar(
  overrides?: Parameters<typeof ToolbarItems.createSelectElement>[0]
) {
  const item = ToolbarItems.createSelectElement({
    itemPriority: 10,
    ...overrides,
  });

  const { getByRole } = render(
    <ToolbarComposer
      usage={ToolbarUsage.ContentManipulation}
      orientation={ToolbarOrientation.Vertical}
      items={[item]}
    />
  );

  const selectButton = getByRole("button");
  expect(selectButton.getAttribute("data-item-id")).toEqual(
    SelectionTool.toolId
  );

  return selectButton;
}

describe("Select toolbar button selection tool detection", () => {
  beforeEach(() => {
    selectionToolBaseMock.current = undefined;
    // ToolGroup measures its container to decide overflow; jsdom returns 0x0 rects.
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
      function (this: HTMLElement) {
        if (this.classList.contains("uifw-toolbar-group-toolGroup_container")) {
          return DOMRect.fromRect({ width: 1000, height: 1000 });
        }
        return new DOMRect();
      }
    );
  });

  afterEach(() => {
    selectionToolBaseMock.current = undefined;
  });

  it.each([
    { label: "SelectionTool", toolClass: SelectionTool },
    { label: "SelectionTool subclass", toolClass: CustomSelectionTool },
  ])(
    "starts the default tool when clicking Select with $label as defaultToolId",
    ({ toolClass }) => {
      toolClass.register("Test");
      IModelApp.toolAdmin.defaultToolId = toolClass.toolId;

      const startDefaultToolSpy = vi
        .spyOn(IModelApp.toolAdmin, "startDefaultTool")
        .mockResolvedValue();
      const runToolSpy = vi
        .spyOn(IModelApp.tools, "run")
        .mockResolvedValue(true);

      const selectButton = renderSelectToolbar();
      fireEvent.click(selectButton);

      expect(startDefaultToolSpy).toHaveBeenCalledOnce();
      expect(runToolSpy).not.toHaveBeenCalled();
    }
  );

  it("falls back to SelectionTool when clicking Select with a non-selection defaultToolId", () => {
    CustomNonSelectionTool.register("Test");
    IModelApp.toolAdmin.defaultToolId = CustomNonSelectionTool.toolId;

    const startDefaultToolSpy = vi
      .spyOn(IModelApp.toolAdmin, "startDefaultTool")
      .mockResolvedValue();
    const runToolSpy = vi.spyOn(IModelApp.tools, "run").mockResolvedValue(true);

    const selectButton = renderSelectToolbar();
    fireEvent.click(selectButton);

    expect(startDefaultToolSpy).not.toHaveBeenCalled();
    expect(runToolSpy).toHaveBeenCalledWith(SelectionTool.toolId);
  });

  it("highlights Select for SelectionTool and subclasses across tool switches", () => {
    let currentActiveTool: InteractiveTool | undefined =
      new CustomSelectionTool();
    vi.spyOn(IModelApp.toolAdmin, "activeTool", "get").mockImplementation(
      () => currentActiveTool
    );

    const selectButton = renderSelectToolbar();
    expect(selectButton.getAttribute("data-iui-active")).toEqual("true");

    currentActiveTool = new CustomNonSelectionTool();
    act(() => {
      SyncUiEventDispatcher.dispatchImmediateSyncUiEvent(
        SyncUiEventId.ToolActivated
      );
    });
    expect(selectButton.getAttribute("data-iui-active")).not.toEqual("true");

    currentActiveTool = new SelectionTool();
    act(() => {
      SyncUiEventDispatcher.dispatchImmediateSyncUiEvent(
        SyncUiEventId.ToolActivated
      );
    });
    expect(selectButton.getAttribute("data-iui-active")).toEqual("true");
  });

  it("starts and highlights a SelectionToolBase sibling tool", async () => {
    selectionToolBaseMock.current = MockSelectionToolBase;
    // Test setup imports the AppUI barrel through TestUtils before file-level mocks apply.
    vi.resetModules();

    const [coreFrontend, appuiReact] = await Promise.all([
      import("@itwin/core-frontend"),
      import("../../appui-react.js"),
    ]);
    coreFrontend.IModelApp.toolAdmin.defaultToolId =
      CustomMultiIModelSelectionTool.toolId;
    CustomMultiIModelSelectionTool.register("Test");

    const startDefaultToolSpy = vi
      .spyOn(coreFrontend.IModelApp.toolAdmin, "startDefaultTool")
      .mockResolvedValue();
    const runToolSpy = vi
      .spyOn(coreFrontend.IModelApp.tools, "run")
      .mockResolvedValue(true);

    let currentActiveTool: InteractiveTool | undefined =
      new CustomNonSelectionTool();
    vi.spyOn(
      coreFrontend.IModelApp.toolAdmin,
      "activeTool",
      "get"
    ).mockImplementation(() => currentActiveTool);

    const item = appuiReact.ToolbarItems.createSelectElement({
      itemPriority: 10,
    });
    const { getByRole } = render(
      <appuiReact.ToolbarComposer
        usage={appuiReact.ToolbarUsage.ContentManipulation}
        orientation={appuiReact.ToolbarOrientation.Vertical}
        items={[item]}
      />
    );
    const selectButton = getByRole("button");
    expect(selectButton.getAttribute("data-item-id")).toEqual(
      coreFrontend.SelectionTool.toolId
    );
    expect(selectButton.getAttribute("data-iui-active")).not.toEqual("true");

    fireEvent.click(selectButton);

    expect(startDefaultToolSpy).toHaveBeenCalledOnce();
    expect(runToolSpy).not.toHaveBeenCalled();

    currentActiveTool = new CustomMultiIModelSelectionTool();
    act(() => {
      appuiReact.SyncUiEventDispatcher.dispatchImmediateSyncUiEvent(
        appuiReact.SyncUiEventId.ToolActivated
      );
    });
    expect(selectButton.getAttribute("data-iui-active")).toEqual("true");
  });

  it("allows caller overrides.isActiveCondition to win over the default", () => {
    vi.spyOn(IModelApp.toolAdmin, "activeTool", "get").mockReturnValue(
      new CustomSelectionTool()
    );

    const customCondition = new ConditionalBooleanValue(
      () => false,
      [SyncUiEventId.ToolActivated]
    );
    const selectButton = renderSelectToolbar({
      isActiveCondition: customCondition,
    });

    expect(selectButton.getAttribute("data-iui-active")).not.toEqual("true");
  });
});
