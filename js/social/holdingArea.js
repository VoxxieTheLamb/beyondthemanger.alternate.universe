/*let caught = false;

function checkDevTools() {
    if (caught) return;

    const widthThreshold = window.outerWidth - window.innerWidth > 160;
    const heightThreshold = window.outerHeight - window.innerHeight > 160;

    if (widthThreshold || heightThreshold) {
        caught = true;
        triggerEasterEgg();
    }

}
window.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    const ctrlOrCmd = e.ctrlKey || e.metaKey;

    if (
        e.key === "F12" ||
        (ctrlOrCmd && e.shiftKey && (key === "i" || key === "j" || key === "c")) ||
        (ctrlOrCmd && key === "u")
    ) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof triggerEasterEgg === "function" && !caught) {
            caught = true;
            triggerEasterEgg();
        }
    }
}, true);

window.addEventListener("blur", checkDevTools);
window.addEventListener("resize", checkDevTools);

function triggerEasterEgg() {
    console.clear();
    console.log(
        "%c👀 CAUGHT! Clicking into DevTools won't save you.",
        "color: red; font-size: 20px; font-weight: bold;"
    );

    const videoUrl = new URL("music/nostalgia.mp4", window.location.href).href;
    const rickTab = window.open("", "_blank");

    if (rickTab) {
        rickTab.document.write(`
    <!DOCTYPE html>
    <html>
    <head><title>👀 CAUGHT</title></head>
    <body style="margin:0;background:#000;overflow:hidden;display:flex;align-items:center;justify-content:center;height:100vh;cursor:pointer;">
    <video id="v" src="${videoUrl}" autoplay playsinline style="width:100%;height:100%;object-fit:contain;"></video>
    <div id="unmute" style="display:none;position:fixed;bottom:32px;left:50%;transform:translateX(-50%);background:rgba(220,38,38,0.95);color:#fff;font:900 18px system-ui,sans-serif;padding:12px 24px;border-radius:999px;border:2px solid #fde047;box-shadow:0 0 24px rgba(0,0,0,0.9);pointer-events:none;">
    🔊 CLICK ANYWHERE FOR AUDIO
    </div>
    <script>
    const v = document.getElementById("v");
    const badge = document.getElementById("unmute");
    v.volume = 1.0;
    v.muted = false;
    v.play().catch(() => {
        v.muted = true;
    badge.style.display = "block";
    v.play().catch(() => {});
    });
    const enableSound = () => {
        v.muted = false;
    v.volume = 1.0;
    badge.style.display = "none";
    if (v.paused) v.play().catch(() => {});
    };
    window.addEventListener("pointerdown", enableSound, { once: true });
    window.addEventListener("keydown", enableSound, { once: true });
    v.addEventListener("ended", () => window.close());
    <\/script>
    </body>
    </html>
    `);
            rickTab.document.close();
        }

        document.documentElement.innerHTML = "";
        window.location.replace("about:blank");
    }
*/
