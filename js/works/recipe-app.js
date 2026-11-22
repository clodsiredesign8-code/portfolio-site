// レシピアプリページ専用の関数を定義
function initRecipeApp() {
  // 1.追加先のHTML要素を定義して代入
  const appealSection = document.getElementById("work-appeal-section");

  // 2.追加するHTML要素を作成
  // 2-1.createElementでHTML要素を新しく作ってクラス名属性を付けた
  const workLinkSet = document.createElement("div");
  workLinkSet.classList.add("work-link-set");

  // 3.見出しh3を作成（まだsetに追加してない）
  const workLinkHeading = document.createElement("h3");
  workLinkHeading.textContent = "参考資料";

  // 4.リンクボタンを作成（まだsetに追加してない）
  // 4-1.まず親要素をworkLinkContentを作成
  const workLinkContent = document.createElement("div");
  workLinkContent.classList.add("work-link-content");

  // 4-2.それぞれのボタンの情報をオブジェクトとして持つ配列を作成
  const links = [
    {
      text: "要件定義書 ↗",
      url: "https://docs.google.com/document/d/1FyOCpu5NBjTCLGhGM5X-1k0UqOYtrMov/edit"
    },
    {
      text: "画面仕様書 ↗",
      url: "https://docs.google.com/spreadsheets/d/1a1KrAcz3sITOy8_gZF4gRuVGryJqCNQo8y9H4-5xXuk/edit?gid=0#gid=0"
    },
    {
      text: "デザインカンプ ↗",
      url: "https://www.figma.com/design/RGzHN2k6q5UGd7QUgAaKqj/%E3%81%86%E3%81%A1%E3%81%AE%E3%83%AC%E3%82%B7%E3%83%94?node-id=398-11402&t=ZrCBZubEtglba4MF-1"
    }
  ];

  // 4-3.繰り返し処理でリンクボタンを作成してworkLinkContentに追加する
  links.forEach((link) => {
    // 処理1:aタグリンク要素を作成
    const linkButton = document.createElement("a");
    // 処理2：aタグの属性に配列の値を入れる
    linkButton.textContent = link.text;
    linkButton.href = link.url;
    linkButton.target = " blank";
    linkButton.rel = "noopener noreferrer";

    // 処理3：aタグにクラス名も追加
    linkButton.classList.add("work-link-button");

    // 処理4：親要素のworkLinkContentにリンクボタンを追加
    workLinkContent.appendChild(linkButton);
  });

  // 5.作成したh3要素とworkLinkContentをセットに追加
  workLinkSet.appendChild(workLinkHeading);
  workLinkSet.appendChild(workLinkContent);

  // 6.最後にアピールセクションにリンクセットを追加
  appealSection.appendChild(workLinkSet);

  // 7.その他の調整箇所
  document.getElementById("work-link").textContent = "アプリを見る ↗";
}