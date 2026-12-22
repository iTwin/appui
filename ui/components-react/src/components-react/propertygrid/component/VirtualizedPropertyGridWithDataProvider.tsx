/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

/** @packageDocumentation
 * @module PropertyGrid
 */

import React, { useEffect, useImperativeHandle, useRef, useState } from "react";
import {
  usePropertyGridEventHandler,
  usePropertyGridModel,
  useTrackedPropertyGridModelSource,
} from "../internal/PropertyGridHooks.js";
import type { PropertyCategoryRendererManager } from "../PropertyCategoryRendererManager.js";
import type { IPropertyDataProvider } from "../PropertyDataProvider.js";
import type {
  CommonPropertyGridProps,
  PropertyGridContentHighlightProps,
} from "./PropertyGridCommons.js";
import { VirtualizedPropertyGridImpl } from "./VirtualizedPropertyGrid.js";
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
  /**
   * Ref that gives access to [[VirtualizedPropertyGridWithDataProviderAttributes]], e.g. to reset the scroll position.
   * @beta
   */
  gridRef?: React.Ref<VirtualizedPropertyGridWithDataProviderAttributes>;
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

/**
 * Attributes of [[VirtualizedPropertyGridWithDataProvider]] component, accessible through its `gridRef` prop.
 * @beta
 */
export interface VirtualizedPropertyGridWithDataProviderAttributes {
  /**
   * Scrolls the grid to the top. The grid keeps its scroll position when data is reloaded, so this
   * can be used to reset it when properties of another item are loaded, e.g. when selection changes.
   */
  scrollToTop(): void;
}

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
    const { modelSource, inProgress } = useTrackedPropertyGridModelSource({
      dataProvider: props.dataProvider,
    });

    const model = usePropertyGridModel({ modelSource });
    const eventHandler = usePropertyGridEventHandler({ modelSource });
    const isLoaderShown = useDelayedLoader(inProgress);
    // `VirtualizedPropertyGridImpl` is rendered directly to get a ref to it without adding a ref to `VirtualizedPropertyGrid`.
    const implRef = useRef<VirtualizedPropertyGridImpl>(null);
    useImperativeHandle(
      props.gridRef,
      () => ({ scrollToTop: () => implRef.current?.scrollToTop() }),
      []
    );

    if (!model) return <Loader />;

    // The grid is kept mounted while data is reloaded, so it keeps its state, like the scroll position.
    return (
      <div className="components-virtualized-property-grid-with-data-provider">
        {/* Loader only covers the grid visually, so the grid is made inert to prevent keyboard and screen reader access to outdated data. */}
        <div inert={isLoaderShown ? inertAttributeValue : undefined}>
          <VirtualizedPropertyGridImpl
            {...props}
            ref={implRef}
            model={model}
            eventHandler={eventHandler}
            // eslint-disable-next-line @typescript-eslint/no-deprecated
            editorSystem={props.editorSystem ?? "legacy"}
          />
        </div>
        {isLoaderShown && <Loader />}
      </div>
    );
  };

/** React 19 treats `inert` as a boolean attribute, while React 18 only renders it when it's a string. */
const inertAttributeValue = (
  Number(React.version.split(".")[0]) >= 19 ? true : ""
) as boolean;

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
