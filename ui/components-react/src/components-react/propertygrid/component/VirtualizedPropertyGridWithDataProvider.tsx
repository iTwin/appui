/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

/** @packageDocumentation
 * @module PropertyGrid
 */

import React, { useEffect, useMemo, useState } from "react";
import {
  usePropertyGridEventHandler,
  usePropertyGridModel,
  useTrackedPropertyGridModelSourceWithData,
} from "../internal/PropertyGridHooks.js";
import type { PropertyCategoryRendererManager } from "../PropertyCategoryRendererManager.js";
import type { IPropertyDataProvider } from "../PropertyDataProvider.js";
import type {
  CommonPropertyGridProps,
  PropertyGridContentHighlightProps,
} from "./PropertyGridCommons.js";
import { VirtualizedPropertyGrid } from "./VirtualizedPropertyGrid.js";
import { ProgressRadial } from "@itwin/itwinui-react";

/**
 * @public
 */
interface VirtualizedPropertyGridWithDataProviderBaseProps
  extends CommonPropertyGridProps {
  /** Property data provider used by the property grid */
  dataProvider: IPropertyDataProvider;
  /** Properties for highlighting property data in the grid. */
  highlight?: PropertyGridContentHighlightProps;
  /** Custom property category renderer manager. Defaults to [[PropertyCategoryRendererManager.defaultManager]]. */
  propertyCategoryRendererManager?: PropertyCategoryRendererManager;
  /** Width of the property grid component. */
  width: number;
  /** Height of the property grid component. */
  height: number;
}

/** @public */
interface VirtualizedPropertyGridWithDataProviderLegacyProps
  extends VirtualizedPropertyGridWithDataProviderBaseProps {
  /**
   * Specifies which editors system should be used: legacy or the new one.
   * @default "legacy"
   * @beta
   * @deprecated in 5.30. Legacy editors system is deprecated. Use `editorSystem: "new"`.
   */
  editorSystem?: "legacy";
}

/**
 * @public
 */
interface VirtualizedPropertyGridWithDataProviderNewProps
  extends VirtualizedPropertyGridWithDataProviderBaseProps {
  /**
   * Specifies which editors system should be used: legacy or the new one.
   * @default "legacy"
   * @beta
   */
  editorSystem: "new";
}

/**
 * Properties for [[VirtualizedPropertyGridWithDataProvider]] React component
 * @public
 * @deprecated in 4.17.0. Use `React.ComponentProps<typeof VirtualizedPropertyGridWithDataProvider>`
 */
export type VirtualizedPropertyGridWithDataProviderProps =
  | VirtualizedPropertyGridWithDataProviderLegacyProps
  | VirtualizedPropertyGridWithDataProviderNewProps;

interface VirtualizedPropertyGridWithDataProviderComponent {
  /**
   * [[VirtualizedPropertyGrid]] React Component which takes a data provider and
   * sets up default implementations for `IPropertyGridModelSource` and `IPropertyGridEventHandler`
   * @public
   */
  (props: VirtualizedPropertyGridWithDataProviderNewProps): React.JSX.Element;
  /**
   * @deprecated in 5.30. Use `VirtualizedPropertyGridWithDataProvider` with `editorSystem="new"` instead.
   * @public
   */
  (
    props: VirtualizedPropertyGridWithDataProviderLegacyProps
  ): React.JSX.Element;
  /** @public */
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  (props: VirtualizedPropertyGridWithDataProviderProps): React.JSX.Element;
}

/**
 * [[VirtualizedPropertyGrid]] React Component which takes a data provider and
 * sets up default implementations for `IPropertyGridModelSource` and `IPropertyGridEventHandler`
 * @public
 */
export const VirtualizedPropertyGridWithDataProvider: VirtualizedPropertyGridWithDataProviderComponent =
  (
    /* eslint-disable-next-line @typescript-eslint/no-deprecated */
    props: VirtualizedPropertyGridWithDataProviderProps
  ) => {
    const { modelSource, inProgress, propertyData } =
      useTrackedPropertyGridModelSourceWithData({
        dataProvider: props.dataProvider,
      });

    const model = usePropertyGridModel({ modelSource });
    const eventHandler = usePropertyGridEventHandler({ modelSource });
    const isLoaderShown = useDelayedLoader(inProgress);

    // Columns ratio is stored here, so it's kept when the grid is re-mounted.
    const [columnRatio, setColumnRatio] = useState<number>();
    const dividerProps = useMemo(
      () => ({ ratio: columnRatio, onRatioChanged: setColumnRatio }),
      [columnRatio]
    );

    if (!model) return <Loader />;

    // The grid is kept mounted while data is reloaded, so it keeps its state, like the scroll position.
    return (
      <div className="components-virtualized-property-grid-with-data-provider">
        <VirtualizedPropertyGrid
          {...props}
          // Re-mount the grid when data of another item is loaded to reset its state, like the scroll position.
          key={propertyData?.itemId}
          model={model}
          eventHandler={eventHandler}
          // eslint-disable-next-line @typescript-eslint/no-deprecated
          editorSystem={props.editorSystem ?? "legacy"}
          dividerProps={dividerProps}
        />
        {isLoaderShown && <Loader />}
      </div>
    );
  };

function Loader() {
  return (
    <div className="components-virtualized-property-grid-loader">
      <ProgressRadial indeterminate size={"large"} />
    </div>
  );
}

/** Returns `true` when loading takes longer than 250 ms. */
function useDelayedLoader(isLoading: boolean) {
  const [isLoaderShown, setIsLoaderShown] = useState(false);
  useEffect(() => {
    if (!isLoading) {
      // The model is updated from an effect too, so hiding the loader here avoids briefly showing outdated data.
      setIsLoaderShown(false);
      return;
    }

    const timeout = setTimeout(() => setIsLoaderShown(true), 250);
    return () => clearTimeout(timeout);
  }, [isLoading]);
  return isLoaderShown;
}
