// alert("hello");
// $(function() {
//   $('#js-drawer-icon').on('click', function() {
//     $(this).toggleClass('is-active');         // ハンバーガー ↔ ✖️
//     $('#js-drawer-content').toggleClass('is-active'); // ドロワーメニュー開閉
//   });

//   jQuery('#js-drawer-content a').on("click", function (e) {
//     console.log("リンクがクリックされました");
//     jQuery("#js-drawer-icon").removeClass("is-active");
//     jQuery("#js-drawer-content").removeClass("is-active");
//   });
// });

$(function () {
  const $icon = $("#js-drawer-icon");
  const $drawer = $("#js-drawer-content");
  const headerH = 64; // ヘッダー高さに合わせる（必要なら取得に変える）

  // 初期状態
  $drawer.css({
    overflow: "hidden",
    height: 0,
    display: "block", // animateするためにdisplay:noneは使わない
  });

  $icon.on("click", function () {
    const isOpen = $drawer.hasClass("is-active");
    const targetH = $(window).height() - headerH;

    if (!isOpen) {
      $drawer
        .addClass("is-active")
        .stop(true, false)
        .animate({ height: targetH }, 250);
      $icon.addClass("is-active");
    } else {
      $drawer
        .removeClass("is-active")
        .stop(true, false)
        .animate({ height: 0 }, 250);
      $icon.removeClass("is-active");
    }
  });

  // リンククリックで閉じる（既にある処理の中身を高さアニメに）
  $("#js-drawer-content a").on("click", function () {
    $drawer
      .removeClass("is-active")
      .stop(true, false)
      .animate({ height: 0 }, 250);
    $icon.removeClass("is-active");
  });

  // 画面回転/リサイズ対策（開いてる時は高さを再計算）
  $(window).on("resize", function () {
    if ($drawer.hasClass("is-active")) {
      $drawer.height($(window).height() - headerH);
    }
  });
});

// // fv画像のレスポンシブスケーリング
// function updateFvScale() {
//   const $wrap = $(".fv__images");
//   const $canvas = $wrap.find(".fv__image");
//   if ($wrap.length === 0 || $canvas.length === 0) return;

//   // SP(375px以下)だけスケール計算、それ以外は通常表示に戻す
//   if (!window.matchMedia("(max-width: 375px)").matches) {
//     $canvas[0].style.setProperty("--fv-scale", "1");
//     return;
//   }

//   const baseW = 375;
//   const isSmall = window.matchMedia("(max-width: 375px)").matches;
//   const scale = isSmall ? Math.max(0.5, window.innerWidth / baseW) : 1;
//   document.documentElement.style.setProperty("--site-scale", String(scale));
// }
// 375px未満でサイト全体を等倍縮小（jQuery）
function updateSiteScale() {
  const baseW = 375;
  const minW = 280;

  const isSmall = window.matchMedia("(max-width: 375px)").matches;

  const minScale = minW / baseW;
  const scaleRaw = $(window).width() /baseW;
  const scale = isSmall ? Math.max(minScale, scaleRaw) : 1;

  $(":root").css("--site-scale", scale);
}

updateSiteScale();
$(window).on("resize", updateSiteScale);

// about-swiper
const aboutSwiper = new Swiper(".js-about-swiper", {
  // Optional parameters
  slidesPerView: "auto",
  spaceBetween: 10,
  loop: true,
  loopAdditionalSlides: false,
  speed: 3000,
  watchOverflow: false,
  allowTouchMove: false,

  autoplay: {
    delay: 0,
    disableOnInteraction: false,
    pauseOnMouseEnter: false,
  },//完成したらコメントアウトを消す
});

// prizes モーダル
document.addEventListener("DOMContentLoaded", function () {
  // 定義
  const modal = document.getElementById("prizes-modal");
  const openButtons = document.querySelectorAll("[data-modal-open]");
  const closeButtons = document.querySelectorAll("[data-modal-close]");

  // // モーダルの置き換え定義
  // const modalImg = document.getElementById("modal-image");
  // const modalTitle = document.getElementById("modal-title");
  // const modalText = document.getElementById("modal-text");

  // モーダルを開くボタン
  openButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();

      // データ取得
      const title = button.dataset.prizesTitle;
      const text = button.dataset.prizesText;
      const imgSrc = button.dataset.prizesImg;

      // モーダルの中身置き換え
      document.getElementById("modal-title").textContent = title;
      document.getElementById("modal-text").innerHTML = text;
      document.getElementById("modal-image").src = imgSrc;
      document.getElementById("modal-image").alt = title;

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  // モーダルを閉じるボタン
  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // スクロール許可
  };

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  // モーダルのオーバーレイをクリックして閉じる
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // ESCキーでモーダルを閉じる
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
});

//spots-swiper
const spotsSwiper = new Swiper(".js-spots-swiper", {
  slidesPerView: "auto",
  spaceBetween: 16,
  centeredSlides: true,
  loop: true,
  watchOverflow: false,

  keyboard: {
    enabled: true,
  },
  // pagination: {
  //   el: ".spots__swiper-pagination",
  //   clickable: true,
  // },
  navigation: {
    nextEl: ".spots__swiper-button-next",
    prevEl: ".spots__swiper-button-prev",
  },

  breakpoints: {
    900: {
      spaceBetween: 32,
      centeredSlides: false,
    }
  }
});//完成したらコメントアウトを消す

// qa-accordion

jQuery(function() {
  jQuery(".qa__list-item.is-open .qa__answer").show();
});

jQuery(".js-accordion").on("click", function() {
  // e.preventDefault();→リンクを押してもページ遷移しない目的のもの
  // <a>などはデフォルトの既定動作があるのでページ遷移など起きるため必要だが、<button＞自体は遷移の既定動作はないので不要。しかし、将来フォームの中に入るとtype未設定の場合、type="submit"になると遷移などの動きが生じてしまうためHTMLのbuttonにtype="button"を付けることで防げる。

  const $item = jQuery(this).closest(".qa__list-item");
  // closestは一番近い親要素を返す→クリックされた要素から親方向にたどっていって、最初に見つかった .qa__list-item を取る
  const $answer = $item.find(".qa__answer").first();
  // findは一番近い子要素を返す→その .qa__list-item の中から .qa__answer を探す最初に見つかった .qa__answer を取る
  

  if ($item.hasClass("is-open")) {
    $item.removeClass("is-open");
    $answer.stop(true, true).slideUp(400);
    // stopは連打した時の変な動きを止める
  } else {
    $item.addClass("is-open");
    $answer.stop(true, true).slideDown(400);
  }
});

// contact 入力エラー時
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact__form");
  if (!form) return;

  const fields = form.querySelectorAll(
    ".form-text, .form-select, .form-textarea, .form-checkbox__input"
  );

  const setState = (el, { showError }) => {
    const wrapper = el.classList.contains("form-checkbox__input")
      ? el.closest(".form-checkbox")
      : el.closest(".form-field__item");

    if (!wrapper) return;

    const isInvalid = !el.checkValidity();
    wrapper.classList.toggle("is-error", showError && isInvalid);
  };

  fields.forEach((el) => {
    // 初期状態はエラーを出さない
    setState(el, { showError: false });

    // blurしたら「触った」とみなしてエラー表示
    el.addEventListener("blur", () => {
      el.dataset.touched = "true";
      setState(el, { showError: true });
    });

    // 入力中：touched後だけリアルタイム更新（入力で直ったら赤解除）
    // checkboxは input が発火しない/不安定なので change で処理する
    el.addEventListener("input", () => {
      if (el.classList.contains("form-checkbox__input")) return;
      const touched = el.dataset.touched === "true";
      setState(el, { showError: touched });
    });

    el.addEventListener("change", () => {

      if (
        el.classList.contains("form-select") ||
        el.classList.contains("form-checkbox__input")
      ) {
        el.dataset.touched = "true";
      }
      const touched = el.dataset.touched === "true";
      setState(el, { showError: touched });
    });
  });

  // 送信時：全部touchedにして一括表示（未入力があれば送信止める）
  form.addEventListener("submit", (e) => {
    let hasError = false;

    fields.forEach((el) => {
      el.dataset.touched = "true";
      const ok = el.checkValidity();
      setState(el, { showError: true });
      if (!ok) hasError = true;
    });

    if (hasError) {
      e.preventDefault();
      const firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) firstInvalid.focus();
    } else {
      e.preventDefault();
      alert("送信が完了しました。お問い合わせありがとうございました。");

      form.reset();

      // 状態を完全に初期化（touchedとis-errorを消す）
      fields.forEach((el) => {
        delete el.dataset.touched;
        setState(el, { showError: false });
      });
    }
  });
});
// トップページへ戻る
document.addEventListener("DOMContentLoaded", () => {
  const backToTop = document.querySelector(".page-top");
  if (!backToTop) return;

  backToTop.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

// スクロールでトップページ表示
document.addEventListener("DOMContentLoaded", () => {
  const backToTop = document.querySelector(".page-top");
  if (!backToTop) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTop.classList.add("is-show");
    } else {
      backToTop.classList.remove("is-show");
    }
  });
});

// 各セクションへのスムーススクロール
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".header__nav-list a, .header__drawer-list a, .header__nav-button a, .fv__device-btn a, .about__btn a");

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const href = link.getAttribute("href");
      if (href.startsWith("#")) {
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }
    });
  });
});

