import { cleanup, render, screen, waitFor, fireEvent } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HeroVideo } from "@/components/hero-video";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
function motionPreference(reduced: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: reduced, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
}
describe("Opening video", () => {
  it("does not download or autoplay video for reduced-motion visitors", () => {
    motionPreference(true);
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    const { container } = render(<HeroVideo src="/baseball.mp4" poster="/baseball.jpg" />);
    const video = container.querySelector("video");
    expect(video).not.toHaveAttribute("src");
    expect(video).not.toHaveAttribute("autoplay");
    expect(video).toHaveAttribute("poster", "/baseball.jpg");
    expect(screen.getByRole("button", { name: "Play background video" })).toBeInTheDocument();
  });
  it("loads the muted loop and exposes a pause control during playback", async () => {
    motionPreference(false);
    const { container } = render(<HeroVideo src="/baseball.mp4" poster="/baseball.jpg" />);
    const video = container.querySelector("video");
    expect(video).not.toBeNull();
    await waitFor(() => expect(video).toHaveAttribute("src", "/baseball.mp4"));
    expect(video).toHaveAttribute("loop");
    expect(video?.muted).toBe(true);
    if (!video) throw new Error("Video missing");
    const pause = vi.spyOn(video, "pause").mockImplementation(() => {});
    fireEvent.play(video);
    fireEvent.click(screen.getByRole("button", { name: "Pause background video" }));
    expect(pause).toHaveBeenCalledOnce();
  });
});
