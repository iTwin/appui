/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import { PropertyRecord } from "@itwin/appui-abstract";
import { render, waitFor } from "@testing-library/react";
import { VirtualizedPropertyGridImpl } from "../../../components-react/propertygrid/component/VirtualizedPropertyGrid.js";
import { MutableGridItemFactory } from "../../../components-react/propertygrid/internal/flat-items/MutableGridItemFactory.js";
import { PropertyGridEventHandler } from "../../../components-react/propertygrid/internal/PropertyGridEventHandler.js";
import { PropertyGridModelSource } from "../../../components-react/propertygrid/internal/PropertyGridModelSource.js";
import type { PropertyData } from "../../../components-react/propertygrid/PropertyDataProvider.js";
import { PropertyDataChangeEvent } from "../../../components-react/propertygrid/PropertyDataProvider.js";
import TestUtils from "../../TestUtils.js";

describe("VirtualizedPropertyGrid", () => {
  function createData(value: string): PropertyData {
    return {
      label: PropertyRecord.fromString("Item"),
      categories: [{ name: "Group", label: "Group", expand: true }],
      records: {
        Group: [TestUtils.createPrimitiveStringProperty("prop", value)],
      },
    };
  }

  it("removes heights of nodes that are no longer in the model", async () => {
    const modelSource = new PropertyGridModelSource(
      new MutableGridItemFactory()
    );
    const eventHandler = new PropertyGridEventHandler(modelSource);
    const dataProvider = {
      onDataChanged: new PropertyDataChangeEvent(),
      getData: async () => createData("Value"),
    };
    const ref = React.createRef<VirtualizedPropertyGridImpl>();
    const renderGrid = () => (
      <VirtualizedPropertyGridImpl
        ref={ref}
        model={modelSource.getModel()!}
        eventHandler={eventHandler}
        dataProvider={dataProvider}
        width={500}
        height={500}
      />
    );

    modelSource.setPropertyData(createData("Value 1"));
    const { rerender } = render(renderGrid());
    const getMeasuredKeys = () => [
      ...ref.current!.state.dynamicNodeHeights.keys(),
    ];
    await waitFor(() => expect(getMeasuredKeys()).toHaveLength(2));

    // reloaded data creates nodes with new keys
    modelSource.setPropertyData(createData("Value 2"));
    rerender(renderGrid());

    const modelKeys = modelSource
      .getModel()!
      .getFlatGrid()
      .map((node) => node.key);
    await waitFor(() =>
      expect(getMeasuredKeys().sort()).toEqual([...modelKeys].sort())
    );
  });
});
