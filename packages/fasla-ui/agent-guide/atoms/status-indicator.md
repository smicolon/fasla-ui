# Status Indicator

A presence dot — online, away, busy or offline — with an accessible name in the page's language, so colour never carries the status alone.

## Install

```bash
npx @smicolon/fasla-ui@latest add status-indicator
```

- Packages it needs: `class-variance-authority`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/status-indicator.tsx`.

## Import and parts

Import from `@/components/ui/status-indicator`: `StatusIndicator`, `statusIndicatorVariants`, `STATUS_LABELS`.

- `StatusIndicator` is one component: `import { StatusIndicator } from "@/components/ui/status-indicator"`. It renders a small dot as a `span`.
- It does not position itself. Put it where you want it, for example in a relatively positioned wrapper at the corner of an avatar, or inline before a name.
- `statusIndicatorVariants` is the exported class helper, and `STATUS_LABELS` is the exported table of English and Arabic names for the four statuses.

## Props

### `StatusIndicatorProps`

Also takes every prop of `React.HTMLAttributes<HTMLSpanElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `status` | `Status` | no | Figma `Type`. |
| `size` | `"8" \| "4"` | no | Figma `Size`, in px: `8`, or `4` for the smallest avatar. |
| `label` | `string` | no | Accessible name — read by screen readers, never shown. Defaults to the status in the page's language: "Online" / "متصل", "Away" / "بعيد", "Busy" / "مشغول", "Offline" / "غير متصل". Pass `""` to silence the dot, for when text beside it already says the status. |

## Variants and sizes

| Axis | Values | Default |
| --- | --- | --- |
| `status` | `online`, `away`, `busy`, `offline` | `online` |
| `size` | `8`, `4` | `8` |

- `status` is `online` (success colour), `away` (warning), `busy` (destructive) or `offline` (muted). Default `online`.
- `size` is `"8"` or `"4"` (a string, in px): an 8px dot with a 2px ring, or a 4px dot with a 1px ring. Default `"8"`.
- The ring is in the `background` colour and drawn outside the dot, so the dot's own footprint stays 8px or 4px.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | None: StatusIndicator is not interactive | Nothing changes on hover. |
| Keyboard focus | None: StatusIndicator is not interactive and takes no focus | Nothing to focus. |
| Disabled | None: StatusIndicator has no disabled state | Use `status="offline"` to show that someone is not available. |
| Error | None: StatusIndicator has no error state | Use `status="busy"`, or show your own message. |
| Loading | None: StatusIndicator has no loading state | Leave the dot out until the status is known. |
| Status | `status` | The dot colour changes: green for online, amber for away, red for busy, muted for offline. |

## Accessibility

- Colour alone does not carry the meaning. The dot holds hidden text (`sr-only`) with the status name.
- By default the name is "Online", "Away", "Busy" or "Offline" in English, and the Arabic names in Arabic. Which one is read follows the nearest `lang` attribute, not `dir`.
- Pass `label` to set your own name. Pass `label=""` to drop the name when text beside the dot already says the status, so it is not read twice.

## Right to left

- The dot is a circle, so there is nothing to mirror.
- Its position is up to the parent. Use logical placement there (`end-0`, `ms-`, `me-`).
- The Arabic status name is chosen by `lang="ar"` on the page or on an ancestor. A page with only `dir="rtl"` and no `lang` reads the English name.

## Common mistakes

- Do not use the dot as the only sign of status without a name. Keep the default `label`, or put the status in text and set `label=""`.
- Do not set `label=""` when no text beside the dot says the status.
- Do not pass `size={8}`: `size` is the string `"8"` or `"4"`.
- Do not expect the dot to place itself on an avatar. Wrap both in a `relative` container and position the dot yourself.
- Do not rely on `dir` alone for Arabic names. Set `lang="ar"` on the page.

## Example

```tsx
import { StatusIndicator } from "@/components/ui/status-indicator"

export function PersonRow() {
  return (
    <div className="flex items-center gap-2">
      <StatusIndicator status="online" />
      <span className="text-sm">Alex Doe</span>
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Built against the Figma `Status Indicator` set: Type × Size, 8
variants. Every colour below is the token the set binds.

The dot has no Direction axis: it is a circle, so there is nothing to mirror.
Where it sits is the parent's job — Avatar pins it to the end corner.

Figma's ring is a `theme/background` stroke drawn OUTSIDE the dot, 2px on the
8px dot and 1px on the 4px one. `ring-*` is a box-shadow, so it draws there
too and never changes the dot's footprint.
```
