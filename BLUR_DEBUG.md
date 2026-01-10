# Backdrop-Filter Debug - Why Cards Still Don't Blur

## Current Implementation

1. **Background layers**: `.page-layout-bg::before/after` with `position: fixed`, `z-index: -1`
2. **Cards**: `.card` with `position: relative`, `backdrop-filter: blur(60px)`, `z-index: 1`
3. **PageLayout**: `position: relative` (creates stacking context)

## The Problem

Even though we moved background to PageLayout, `backdrop-filter` still might not work because:

1. **Fixed pseudo-elements on relative parent**: When a parent has `position: relative`, its `::before/::after` pseudo-elements with `position: fixed` might still be in a different stacking context than the children.

2. **Z-index isolation**: `z-index: -1` on fixed elements might place them behind the body background, not behind the cards.

3. **Stacking context hierarchy**: Cards are `position: relative` inside PageLayout, but the background layers are `position: fixed` - this mismatch can prevent blur.

## Why Header Works

Header is `position: fixed` at root level, so it can blur `body::before/after` which are also at root level.

## Potential Solutions

### Solution 1: Make background absolute instead of fixed
- Change `position: fixed` → `position: absolute` on `.page-layout-bg::before/after`
- This puts them in the same stacking context as cards
- But they won't cover the full viewport on scroll

### Solution 2: Remove position: relative from PageLayout
- Cards and background would be in root context
- But this might break layout

### Solution 3: Use a wrapper div for background
- Create a separate div inside PageLayout for background
- Position it absolutely behind cards
- More complex but guaranteed to work

### Solution 4: Increase background visibility
- Make gradients more opaque
- Make cards more transparent
- This won't fix the blur, but will make it more visible if it's working

## Recommended Next Step

Try Solution 3: Create a background wrapper div that's absolutely positioned behind the content. This ensures proper stacking context.

