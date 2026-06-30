// ==UserScript==
// @name binki-atlassian-confluence-ai-chat-fab-hide
// @version 1.0.1
// @homepageURL https://github.com/binki/binki-atlassian-confluence-ai-chat-fab-hide
// @match https://*.atlassian.net/*
// ==/UserScript==

(async () => {
  const style = document.createElement('style');
  style.textContent = `/* This is just the Rovo AI button since the entire FAB container is used by core Confluence functionality. */
  div[data-spotlight-target=rovo-ai-button] {
    display: none;
  }
  `;
  document.head.append(style);
})();
