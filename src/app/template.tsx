/**
 * Page transition. template.tsx re-mounts on every navigation, so the CSS
 * `page-enter` animation (defined in globals.css) replays for each route.
 * CSS-only on purpose: content is visible even before JavaScript loads,
 * and no transform is left behind to break `position: fixed` children.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
