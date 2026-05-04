/**
 * Unit tests for the SplitHero component.
 *
 * Tests:
 * - Renders headline as H1
 * - Renders subheadline text
 * - Renders all CTA buttons with correct labels and links
 * - Headline has correct accessibility role
 */

import { render, screen } from "@testing-library/react";
import { SplitHero } from "@/components/sections/split-hero";

// Mock IntersectionObserver for the AnimateOnScroll child usage
beforeAll(() => {
  global.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
    root = null;
    rootMargin = "";
    thresholds = [];
    takeRecords() {
      return [];
    }
  } as unknown as typeof IntersectionObserver;
});

const defaultProps = {
  headline: "Amir Sohail",
  subheadline: "Process-driven software engineer",
  ctas: [
    { label: "View Case Studies", href: "/case-studies", variant: "primary" as const },
    { label: "Download Resume", href: "/resume.pdf", variant: "secondary" as const },
  ],
};

describe("SplitHero", () => {
  it("renders the headline as an H1 element", () => {
    render(<SplitHero {...defaultProps} />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Amir Sohail");
  });

  it("renders the subheadline text", () => {
    render(<SplitHero {...defaultProps} />);
    expect(screen.getByText("Process-driven software engineer")).toBeInTheDocument();
  });

  it("renders all CTA buttons with correct labels", () => {
    render(<SplitHero {...defaultProps} />);
    expect(screen.getByText("View Case Studies")).toBeInTheDocument();
    expect(screen.getByText("Download Resume")).toBeInTheDocument();
  });

  it("renders CTA links with correct href", () => {
    render(<SplitHero {...defaultProps} />);
    const caseStudiesLink = screen.getByText("View Case Studies").closest("a");
    expect(caseStudiesLink).toHaveAttribute("href", "/case-studies");

    const resumeLink = screen.getByText("Download Resume").closest("a");
    expect(resumeLink).toHaveAttribute("href", "/resume.pdf");
  });

  it("renders the headshot image", () => {
    render(<SplitHero {...defaultProps} />);
    const img = screen.getByAltText("Amir Sohail — Full Stack Developer");
    expect(img).toBeInTheDocument();
  });
});
