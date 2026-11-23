$(function () {

  //index.htmlでページ内リンクでスクロールするときにスムーズにするやつ
  var navHeight = $(".header").outerHeight();

  $('a[href^="#"]').on("click", function () {
    var href = $(this).attr("href");
    var target = $(href == "#" || href == "" ? "html" : href);
    var position = target.offset().top - navHeight;
    $("html, body").animate({ scrollTop: position, }, 300, "swing");
    return false;
  });

  //ページトップに戻るやつ
  $(document).on("click", "#js-page-top", function () {
    $("body,html").animate({ scrollTop: 0, }, 300);
    return false;
  });

});
