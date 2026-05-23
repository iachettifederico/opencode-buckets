const textArea = document.getElementById("text");
const status = document.getElementById("status");

function filename() {
  return "transcript-capture-" + new Date().toISOString().replace(/[:.]/g, "-") + ".txt";
}

browser.storage.local.get("capturedTranscript").then(({ capturedTranscript }) => {
  textArea.value = capturedTranscript || "";
  status.textContent = capturedTranscript
    ? `Loaded ${capturedTranscript.length} characters.`
    : "No captured transcript found.";
});

document.getElementById("save").addEventListener("click", () => {
  const blob = new Blob([textArea.value], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename();
  link.click();
  URL.revokeObjectURL(url);
  status.textContent = "Save requested.";
});

document.getElementById("copy").addEventListener("click", async () => {
  await navigator.clipboard.writeText(textArea.value);
  status.textContent = "Copied to clipboard.";
});
