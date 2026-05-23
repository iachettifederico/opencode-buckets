let shouldStop = false;

function setStatus(message) {
  document.getElementById("status").textContent = message;
}

function runInActiveTab(code) {
  return browser.tabs.executeScript({ code, allFrames: true }).then((results) => {
    const captures = (results || []).filter((result) => result && result.ok);
    if (captures.length > 0) {
      return captures.sort((a, b) => b.lines - a.lines)[0];
    }

    return results && results[0];
  });
}

document.getElementById("stop").addEventListener("click", async () => {
  shouldStop = true;
  await runInActiveTab("window.__localTranscriptCaptureStop = true;");
  setStatus("Stopping after current step...");
});

document.getElementById("capture").addEventListener("click", async () => {
  shouldStop = false;
  const steps = Number(document.getElementById("steps").value || 500);
  const delay = Number(document.getElementById("delay").value || 250);

  setStatus("Capturing. Keep this popup open...");

  const code = `(${captureTranscript.toString()})(${JSON.stringify({ steps, delay })})`;

  try {
    const result = await runInActiveTab(code);

    if (!result || !result.ok) {
      setStatus(result && result.error ? result.error : "Capture failed.");
      return;
    }

    await browser.storage.local.set({ capturedTranscript: result.text });

    await browser.tabs.create({ url: browser.runtime.getURL("result.html") });
    setStatus(`Opened result page with ${result.lines} unique text blocks.\nScroll container: ${result.container}`);
  } catch (error) {
    setStatus(`Error: ${error.message}`);
  }
});

async function captureTranscript(options) {
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  window.__localTranscriptCaptureStop = false;

  function describe(element) {
    if (!element) return "unknown";
    const id = element.id ? `#${element.id}` : "";
    const classes = element.className && typeof element.className === "string"
      ? "." + element.className.trim().split(/\s+/).slice(0, 3).join(".")
      : "";
    return `${element.tagName.toLowerCase()}${id}${classes}`;
  }

  function findScrollableAncestor(start) {
    let element = start;
    while (element && element !== document.body) {
      const style = getComputedStyle(element);
      const canScroll = /(auto|scroll)/.test(style.overflowY) && element.scrollHeight > element.clientHeight + 20;
      if (canScroll) return element;
      element = element.parentElement;
    }

    return document.scrollingElement || document.documentElement;
  }

  function findBestContainer() {
    const active = document.activeElement;
    if (active && active !== document.body) {
      const activeContainer = findScrollableAncestor(active);
      if (activeContainer && activeContainer !== document.scrollingElement) return activeContainer;
    }

    const candidates = Array.from(document.querySelectorAll("body *"))
      .filter((element) => {
        const style = getComputedStyle(element);
        return /(auto|scroll)/.test(style.overflowY) && element.scrollHeight > element.clientHeight + 40;
      })
      .map((element) => {
        const label = [
          element.getAttribute("aria-label"),
          element.getAttribute("role"),
          element.id,
          element.className,
          element.innerText
        ].filter(Boolean).join(" ").toLowerCase();

        const transcriptScore = /(transcript|caption|captions|speaker|chapters)/.test(label) ? 1000 : 0;
        const sizeScore = Math.min(element.innerText.length, 5000) + element.scrollHeight - element.clientHeight;
        return { element, score: transcriptScore + sizeScore };
      })
      .sort((a, b) => b.score - a.score);

    return candidates[0] ? candidates[0].element : document.scrollingElement || document.documentElement;
  }

  function collectVisibleText(root, seen, lines) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);

    while (walker.nextNode()) {
      const node = walker.currentNode;
      const rect = node.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 8) continue;
      if (rect.bottom < 0 || rect.top > innerHeight) continue;

      const text = node.innerText && node.innerText.replace(/\s+/g, " ").trim();
      if (!text || text.length < 2 || text.length > 2000) continue;

      const childText = Array.from(node.children)
        .map((child) => child.innerText && child.innerText.replace(/\s+/g, " ").trim())
        .filter(Boolean)
        .join(" ");

      if (childText && childText.length >= text.length) continue;

      if (!seen.has(text)) {
        seen.add(text);
        lines.push(text);
      }
    }
  }

  const container = findBestContainer();

  if (!container) {
    return { ok: false, error: "No scrollable transcript-like container found." };
  }

  const seen = new Set();
  const lines = [];
  const originalTop = container.scrollTop;
  let stableSteps = 0;
  let previousTop = -1;
  let previousCount = 0;

  container.scrollTop = 0;
  await sleep(options.delay);

  for (let step = 0; step < options.steps; step += 1) {
    if (window.__localTranscriptCaptureStop) break;

    collectVisibleText(container, seen, lines);
    container.scrollTop += Math.max(80, Math.floor(container.clientHeight * 0.75));
    await sleep(options.delay);

    const unchanged = container.scrollTop === previousTop && lines.length === previousCount;
    stableSteps = unchanged ? stableSteps + 1 : 0;
    previousTop = container.scrollTop;
    previousCount = lines.length;

    if (stableSteps >= 5) break;
  }

  collectVisibleText(container, seen, lines);
  container.scrollTop = originalTop;

  return {
    ok: true,
    text: lines.join("\n"),
    lines: lines.length,
    container: describe(container)
  };
}
