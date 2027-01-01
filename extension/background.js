// wishwork browser extension: opens wishwork with the page you're on, so it can be pinned to your board.
const APP = 'https://devnmoor.github.io/wishwork/';

function addToWishwork(pageUrl) {
  if (!pageUrl || !/^https?:\/\//i.test(pageUrl)) return;
  const url = APP + '?url=' + encodeURIComponent(pageUrl) + '&from=ext';
  chrome.windows.create({ url, type: 'popup', width: 460, height: 780 }).catch(() => chrome.tabs.create({ url }));
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg && msg.type === 'wishwork-add') addToWishwork(msg.url);
});

chrome.action.onClicked.addListener((tab) => addToWishwork(tab && tab.url));

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({ id: 'wishwork-page', title: 'Add this page to wishwork', contexts: ['page'] });
  chrome.contextMenus.create({ id: 'wishwork-link', title: 'Add this link to wishwork', contexts: ['link'] });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  addToWishwork(info.menuItemId === 'wishwork-link' ? info.linkUrl : (tab && tab.url));
});
