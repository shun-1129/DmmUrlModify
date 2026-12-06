/**
 * URLを加工する
 * @param {string} originalUrl 加工前のURL
 * @returns {string} 加工後のURL
 */
function processUrl(originalUrl) {
    const url = new URL(originalUrl);
    const originUrl = "https://book.dmm.co.jp";
    const product = "/product/";

    if (url.origin === originUrl && url.pathname.startsWith(product)) {
        alert("このURLはDMMの書籍ページです。!!");
    }

    // 削除するパラメータ
    const removeParameters = [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "fbclid",
        "gclid",
        "utm_term",
        "utm_content",
    ];

    // パラメータ削除
    for (const parameter of removeParameters) {
        url.searchParams.delete(parameter);
    }

    return url.toString();
}
