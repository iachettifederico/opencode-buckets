# Local Transcript Capture Firefox Extension

This is a local-only temporary Firefox extension for capturing text from a virtualized transcript panel, such as a Microsoft Stream transcript that renders items only while scrolling.

## Safety Model

- The extension is local source code in this repository.
- It does not send data to any server.
- It requests only `activeTab` and `storage` permissions.
- It runs only when you click the extension button.
- It stores the latest capture in local extension storage only so it can show a local result page.

Do not publish or permanently install this extension without reviewing it again.

## Load Temporarily In Firefox

1. Open `about:debugging#/runtime/this-firefox`.
2. Click `Load Temporary Add-on...`.
3. Select `manifest.json` from this directory:

```text
will-clark-video-discussion/firefox-transcript-capture/manifest.json
```

## Capture A Transcript

1. Open the Stream recording in Firefox.
2. Open the transcript panel.
3. Click the `Local Transcript Capture` toolbar button.
4. Leave the popup open while capture runs.
5. A local result page opens with the captured text.
6. Use `Save As Text File` or `Copy To Clipboard` from that page.

Recommended save path:

```text
will-clark-video-discussion/transcript-capture.txt
```

## Limitations

- This depends on the page's current DOM and may capture extra visible text.
- If Microsoft Stream changes its transcript structure, results may need cleanup.
- If capture returns too little text, click inside the transcript panel first and try again.
- If the transcript loads slowly, increase the delay per step.
- This does not bypass authentication or permissions.
