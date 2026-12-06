let currentTabId = null;

document.addEventListener("DOMContentLoaded", initialize);

async function initialize() {
    const originalUrlElement = document.getElementById("originalUrl");

    const processedUrlElement = document.getElementById("processedUrl");

    const updateButton = document.getElementById("updateButton");

    const statusElement = document.getElementById("status");

    try {
        // 現在のタブを取得
        const tabs = await chrome.tabs.query({
            active: true,
            lastFocusedWindow: true,
        });

        if (tabs.length === 0 || !tabs[0].url) {
            throw new Error("タブを取得できませんでした。");
        }

        const currentTab = tabs[0];

        currentTabId = currentTab.id;

        // URLを取得
        const originalUrl = currentTab.url;

        // HTTP / HTTPS以外は対象外
        const parsedUrl = new URL(originalUrl);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            throw new Error("このページは処理対象外です。");
        }

        // URL加工
        const processedUrl = processUrl(originalUrl);

        // 画面に表示
        originalUrlElement.value = originalUrl;
        processedUrlElement.value = processedUrl;

        updateButton.disabled = false;

        statusElement.textContent = "URLを取得しました。";
    } catch (error) {
        statusElement.textContent = error.message;
    }
}

// 更新ボタン
document.getElementById("updateButton").addEventListener("click", async () => {
    const processedUrl = document.getElementById("processedUrl").value;

    const statusElement = document.getElementById("status");

    try {
        if (currentTabId === null || !processedUrl) {
            throw new Error("更新対象がありません。");
        }

        // 現在のタブを加工後のURLに更新
        await chrome.tabs.update(currentTabId, {
            url: processedUrl,
        });

        statusElement.textContent = "ページを更新しています。";
    } catch (error) {
        statusElement.textContent = error.message;
    }
});
