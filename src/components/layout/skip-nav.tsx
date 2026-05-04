/**
 * SkipNav — Accessibility skip navigation link.
 *
 * Visually hidden by default, becomes visible when focused via keyboard Tab.
 * Links to #main-content which should be set on the <main> element.
 * Required for WCAG 2.1 AA compliance (Success Criterion 2.4.1).
 */
export function SkipNav() {
  return (
    <a href="#main-content" className="skip-nav">
      Skip to main content
    </a>
  );
}
