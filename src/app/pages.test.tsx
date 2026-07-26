import { render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { vi } from "vitest";

import ContactPage from "@/app/contact/page";
import HomePage from "@/app/page";

vi.mock("@/components/calendly-inline-widget", () => ({
  CalendlyInlineWidget: () => <div data-testid="calendly-widget" />,
}));

vi.mock("@/components/github-contribution-card", () => ({
  GitHubContributionCard: () => <div data-testid="github-contributions" />,
}));

vi.mock("@/components/motion-reveal", () => ({
  MotionReveal: ({
    children,
    className,
  }: {
    children: ReactNode;
    className?: string;
  }) => <div className={className}>{children}</div>,
}));

vi.mock("@/components/project-inquiry-form", () => ({
  ProjectInquiryForm: () => <form aria-label="Project inquiry" />,
}));

vi.mock("@/components/site-header", () => ({
  SiteHeader: () => <header data-testid="site-header" />,
}));

vi.mock("@/components/skills-marquee", () => ({
  SkillsMarquee: () => <div data-testid="skills-marquee" />,
}));

vi.mock("@/components/text-scramble", () => ({
  TextScramble: () => <div data-testid="text-scramble" />,
}));

describe("portfolio pages", () => {
  it("shows LinkedIn in the About card and features the knowledge extractor", () => {
    render(<HomePage />);

    const aboutSection = screen.getByRole("heading", {
      name: "Engineering with clarity first.",
    }).closest("section");

    expect(aboutSection).not.toBeNull();
    expect(
      within(aboutSection as HTMLElement).getByRole("link", {
        name: "linkedin.com/in/nay-ayeyar-8622b11a4",
      }),
    ).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/nay-ayeyar-8622b11a4",
    );
    expect(
      screen.getByRole("heading", { name: "Codebase Knowledge Extractor" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Random Quote Generator" }),
    ).not.toBeInTheDocument();
  });

  it("replaces the direct-contact location card with LinkedIn", () => {
    render(<ContactPage />);

    const directContact = screen
      .getByRole("heading", { name: "Direct contact" })
      .parentElement;

    expect(directContact).not.toBeNull();
    expect(
      within(directContact as HTMLElement).getByRole("link", {
        name: "linkedin.com/in/nay-ayeyar-8622b11a4",
      }),
    ).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/nay-ayeyar-8622b11a4",
    );
    expect(
      within(directContact as HTMLElement).queryByText("Location"),
    ).not.toBeInTheDocument();
  });
});
