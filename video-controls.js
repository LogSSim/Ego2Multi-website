"use strict";

for (const video of document.querySelectorAll("video")) {
  const frame = document.createElement("div");
  frame.className = "video-frame";
  video.before(frame);
  frame.append(video);

  const play = document.createElement("button");
  play.type = "button";
  play.className = "video-play";
  play.setAttribute("aria-label", `Play ${video.getAttribute("aria-label")}`);
  frame.append(play);
  video.controls = false;

  play.addEventListener("click", async () => {
    video.controls = true;
    play.hidden = true;
    video.focus();
    try {
      await video.play();
    } catch {
      // The native controls remain usable if the browser blocks the first attempt.
    }
  });
}
