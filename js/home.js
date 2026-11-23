// MV分スクロールしたらヘッダーに背景が作関数を定義
function initHomeHeaderColor() {
  // 準備
  const header = document.querySelector(".header");
  const mv = document.querySelector(".mv");

  // 1.MVを基準が見えなくなったらis-scrolledクラスを追加する関数を定義
  function changeHeaderColor() {
    // スクロールして、MVの下端がヘッダーの高さを通過したら
    if (mv.getBoundingClientRect().bottom <= 0) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  // 2.スクロールする度に1を実行
  window.addEventListener("scroll", changeHeaderColor);

  // 3.ページを開いた直後にも実行するようにする
  changeHeaderColor();
};

initHomeHeaderColor();