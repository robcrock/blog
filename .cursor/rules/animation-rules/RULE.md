---
alwaysApply: true
---

# Animation Best Practices

## 1. Easing

Prefer custom easing over built-in CSS easings. Use ease-out when an element enters, exits, or responds to the user. Use ease-in-out when an element moves within the screen. Avoid ease-in. It makes the UI feel slow.

This repo defines one easing custom property, on `:root` in `src/design-system/tokens.css`:

```css
--ease-out-quart: cubic-bezier(0.165, 0.84, 0.44, 1);
```

In Tailwind v4, use it as `ease-(--ease-out-quart)`.

The other named curves from older notes (quad, cubic, quint, expo, circ, and the ease-in and ease-in-out sets) are reference names only. They are not custom properties in `tokens.css` or the Tailwind theme. Use `--ease-out-quart` for easing in this repo.

## 2. Duration & Timing

- **Hover transitions**: Use `transition: property 200ms ease` for `color`, `background-color`, `opacity`
- **Spring animations**: When using Motion/Framer Motion using Spring animations usually results in a better animation. Avoid using bouncy spring animations unless you are working with drag gestures.
- **Make your UI feel fast**: Keep in mind that most animations should be fast. We want the user to feel that the UI is responsive and listens to him. No animation should be longer than 1s, unless it's illustrative.
- **Origin-aware**: Animate from the trigger (e.g., dropdown animates from button). Set `transform-origin` accordingly

## 3. Motion/Framer Motion

- Prefer **spring animations** for natural feel (avoid bouncy springs unless using drag gestures)
- Use `transform` instead of `x`/`y` for hardware acceleration:

```tsx
// Prefer this (hardware accelerated)
<motion.div style={{ transform: "translateX(100px)" }} />

// Over this
<motion.div animate={{ x: 100 }} />
```

## 4. Performance

- **Animate mostly**: `opacity`, `transform`
- **Avoid**: Animating `top`, `left`, `width`, `height` — use `transform` instead
- **Blur**: Keep blur values ≤ 20px
- **will-change**: Use sparingly, only for `transform`, `opacity`, `clipPath`, `filter`
- **Never** animate drag gestures with CSS variables

## 5. Radix UI Integration

### Adding animations

Use `asChild` with a `motion` component:

```tsx
<Dialog.Content asChild>
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
  >
    {children}
  </motion.div>
</Dialog.Content>
```

### Exit & layout animations

Hoist state and use `AnimatePresence` with `forceMount`:

```tsx
const [open, setOpen] = useState(false);

return (
  <Dialog.Root open={open} onOpenChange={setOpen}>
    <Dialog.Trigger>Open</Dialog.Trigger>
    <AnimatePresence>
      {open && (
        <Dialog.Content forceMount asChild>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {children}
          </motion.div>
        </Dialog.Content>
      )}
    </AnimatePresence>
  </Dialog.Root>
);
```
