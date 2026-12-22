---
"@itwin/components-react": minor
---

Fixed `VirtualizedPropertyGridWithDataProvider` losing its scroll position and label / value columns ratio when property data is reloaded, e.g. after a property is edited. The grid is no longer unmounted while data is loading. Instead, when loading takes longer than 250 ms, the loader is rendered on top of the grid.

Added `@beta` `gridRef` prop to `VirtualizedPropertyGridWithDataProvider`, which gives access to `VirtualizedPropertyGridWithDataProviderAttributes`. Its `scrollToTop` method can be used to reset the scroll position when properties of another item are loaded, e.g. when selection changes.
