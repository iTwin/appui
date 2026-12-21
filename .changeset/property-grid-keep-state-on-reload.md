---
"@itwin/components-react": minor
---

Fixed `VirtualizedPropertyGridWithDataProvider` losing its scroll position and label / value columns ratio when property data is reloaded, e.g. after a property is edited. The grid is no longer unmounted while data is loading. Instead, when loading takes longer than 250 ms, the loader is rendered on top of the grid.

Added `@beta` `PropertyData.itemId` attribute to identify the item (e.g. an element) that the property data belongs to. When `VirtualizedPropertyGridWithDataProvider` loads data with a different `itemId`, grid state, like the scroll position, is reset, but label / value columns ratio is kept. Data without `itemId` never resets the grid state.

Added `@beta` `dividerProps` prop to `VirtualizedPropertyGrid` to control the label / value columns ratio.
