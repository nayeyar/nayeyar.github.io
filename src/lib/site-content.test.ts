import { describe, expect, it } from "vitest";
import { getPortfolioContent } from "@/lib/site-content";

describe("getPortfolioContent", () => {
  it("preserves the public portfolio contract for identity, assets, and booking links", () => {
    const content = getPortfolioContent();

    expect(content.identity.name).toBe("Nay Ayeyar");
    expect(content.identity.location).toBe("Dallas, TX");
    expect(content.identity.githubUrl).toBe("https://github.com/nayeyar");
    expect(content.identity.linkedinUrl).toBe(
      "https://www.linkedin.com/in/nay-ayeyar-8622b11a4",
    );
    expect(content.identity.email).toContain("@");
    expect(content.hero.profileImage.src).toBe("/resources/images/profilepic_788x788.png");
    expect(content.contact.videoSrc).toBe("/resources/images/video.mp4");
    expect(content.contact.bookingUrl).toBe("https://calendly.com/nayayeyar2230/30min");
  });

  it("features the codebase knowledge extractor instead of the random quote generator", () => {
    const content = getPortfolioContent();
    const project = content.projects.find(
      ({ name }) => name === "Codebase Knowledge Extractor",
    );

    expect(project).toMatchObject({
      href: "https://github.com/nayeyar/codebase-knowledge-extractor",
      tags: expect.arrayContaining([
        "Tree-sitter",
        "Pydantic",
        "Structured Outputs",
        "Map-Reduce",
      ]),
    });
    expect(
      content.projects.some(({ name }) => name === "Random Quote Generator"),
    ).toBe(false);
  });
});
