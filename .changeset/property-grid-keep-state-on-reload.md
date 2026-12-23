---
"@itwin/components-react": patch
---

Fixed `VirtualizedPropertyGridWithDataProvider` losing its scroll position and label / value columns ratio when property data is reloaded, e.g. after a property is edited or another element is selected. The grid is no longer unmounted while data is loading. Instead, when loading takes longer than 250 ms, the loader is rendered on top of the grid.
