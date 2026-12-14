// Add your group's YouTube links and GitHub repository URL below.
const PROJECT_REPOSITORY_URL = "https://github.com/REPLACE-WITH-YOUR-USERNAME/REPLACE-WITH-REPOSITORY";

document.getElementById("year").textContent = new Date().getFullYear();

const repoLink = document.getElementById("repoLink");
if (PROJECT_REPOSITORY_URL.includes("REPLACE-WITH")) {
  repoLink.href = "https://github.com/";
} else {
  repoLink.href = PROJECT_REPOSITORY_URL;
}

// Supports youtube.com/watch?v=..., youtu.be/..., and youtube.com/shorts/...
function getYouTubeEmbedUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    let videoId = "";

    if (url.hostname === "youtu.be" || url.hostname.endsWith(".youtu.be")) {
      videoId = url.pathname.split("/").filter(Boolean)[0] || "";
    } else if (url.hostname.includes("youtube.com")) {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v") || "";
      } else {
        const parts = url.pathname.split("/").filter(Boolean);
        if (["embed", "shorts", "live"].includes(parts[0])) videoId = parts[1] || "";
      }
    }

    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return null;
    return `https://www.youtube-nocookie.com/embed/${videoId}`;
  } catch {
    return null;
  }
}

document.querySelectorAll(".video-frame").forEach((frame) => {
  const rawUrl = frame.dataset.video || "";
  const embedUrl = getYouTubeEmbedUrl(rawUrl);

  if (!embedUrl) return; // Keep the placeholder visible until a valid URL is supplied.

  const iframe = document.createElement("iframe");
  iframe.src = embedUrl;
  iframe.title = "YouTube project demonstration";
  iframe.loading = "lazy";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  frame.replaceChildren(iframe);
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
