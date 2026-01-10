# Card Blur Effect - Technical Analysis

## Current Card CSS Structure

```css
.card {
  background: rgba(24, 24, 27, 0.3) !important;
  backdrop-filter: blur(60px) saturate(200%) !important;
  -webkit-backdrop-filter: blur(60px) saturate(200%) !important;
  position: relative;
  overflow: visible;
  will-change: backdrop-filter;
}
```

## Stacking Context Chain

```
Root Stacking Context
├── body (position: relative) ← Creates stacking context
│   ├── body::before (position: fixed, z-index: 0) ← Background gradient
│   └── body::after (position: fixed, z-index: 0) ← Background pattern
│
└── PageLayout (position: relative) ← Creates NEW stacking context
    └── Cards (position: relative, backdrop-filter) ← Inside PageLayout context
```

## Why backdrop-filter Doesn't Work

### Issue #1: Stacking Context Isolation
- `body` has `position: relative` → creates stacking context
- `PageLayout` has `position: relative` → creates another stacking context
- Cards are inside PageLayout's context
- `backdrop-filter` on cards can only blur elements in the SAME stacking context
- `body::before/after` are in body's context, not PageLayout's context
- **Result**: Cards cannot blur body::before/after

### Issue #2: Fixed vs Relative Positioning
- Background layers: `position: fixed` (viewport-relative)
- Cards: `position: relative` (document-relative)
- In nested stacking contexts, `relative` elements often cannot blur `fixed` elements
- **Result**: Cross-context blur fails

### Issue #3: Z-Index Relationship
- `body::before/after`: `z-index: 0`
- Cards: No z-index (default: auto)
- Even though cards should be "above" in document order, stacking contexts isolate them
- **Result**: Z-index doesn't help across contexts

## Why Header Works

```css
header {
  position: fixed;  ← Creates root-level stacking context
  z-index: 50;      ← Higher than body::before/after (z-index: 0)
}
```

- Header is `position: fixed` → creates its own root-level stacking context
- Both header and body::before/after are at root level
- They can blur each other ✅

## Solutions

### Solution 1: Move Background into PageLayout (Recommended)
Move `body::before/after` to `PageLayout::before/after` so they're in the same stacking context as cards.

### Solution 2: Remove position: relative from body
Remove `position: relative` from body to eliminate one stacking context layer.

### Solution 3: Use CSS filter instead
Apply `filter: blur()` to the card's own background (different effect, but works).

### Solution 4: Make cards fixed/absolute
Not practical - breaks layout.

## Root Cause Summary

**The fundamental issue**: `backdrop-filter` requires the blurred element and filtering element to be in compatible stacking contexts. The current architecture has them in isolated contexts, preventing the blur from working.

