const frameName = "frontier-landscape-game";

export function syncGameAddress() {
  if (window.name !== frameName || parent === window) return;
  parent.postMessage({type: frameName, href: location.href, title: document.title},
    location.origin === "null" ? "*" : location.origin);
}

// A landscape browsing context also rotates native hit testing, scrolling and modal dialogs.
export function mountLandscapeFrame() {
  if (window.name === frameName || !matchMedia("(pointer: coarse), (orientation: portrait)").matches) return false;
  const frame = document.createElement("iframe");
  frame.name = frameName;
  frame.id = "landscape-game";
  frame.title = "边境守望";
  frame.allow = "autoplay; fullscreen";
  const address = new URL(location.href);
  address.searchParams.set("game-frame", "1");
  frame.src = address.href;
  window.addEventListener("message", event => {
    if (event.source !== frame.contentWindow || event.origin !== location.origin ||
        event.data?.type !== frameName) return;
    const url = new URL(event.data.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname) return;
    url.searchParams.delete("game-frame");
    if (url.href !== location.href) history.replaceState(history.state, "", url.href);
    document.title = event.data.title;
  });
  window.addEventListener("hashchange", () => {
    const url = new URL(location.href);
    url.searchParams.set("game-frame", "1");
    frame.src = url.href;
  });
  document.body.replaceChildren(frame);
  return true;
}
