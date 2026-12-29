
$(function () {
  // drawer
  const $icon = $("#js-drawer-icon");
  const $drawer = $("#js-drawer-content");
  const headerH = 64;

  $drawer.css({
    overflow: "hidden",
    height: 0,
    display: "block",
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

  $("#js-drawer-content a").on("click", function () {
    $drawer
      .removeClass("is-active")
      .stop(true, false)
      .animate({ height: 0 }, 250);
    $icon.removeClass("is-active");
  });

  $(window).on("resize", function () {
    if ($drawer.hasClass("is-active")) {
      $drawer.height($(window).height() - headerH);
    }
  });

  // 375px未満でサイト全体を等倍縮小（jQuery）
  function updateSiteScale() {
    const baseW = 375;
    const minW = 280;

    const isSmall = window.matchMedia("(max-width: 375px)").matches;

    const minScale = minW / baseW;
    const scaleRaw = $(window).width() / baseW;
    const scale = isSmall ? Math.max(minScale, scaleRaw) : 1;

    $(":root").css("--site-scale", scale);
  }

  updateSiteScale();
  $(window).on("resize", updateSiteScale);

  // about-swiper
  const aboutSwiper = new Swiper(".js-about-swiper", {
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
    },
  });

  // prizes モーダル（jQuery）
  const $modal = $("#prizes-modal");
  const $openButtons = $("[data-modal-open]");
  const $closeButtons = $("[data-modal-close]");

  const openModal = function () {
    const $button = $(this);

    const title = $button.data("prizesTitle");
    const text = $button.data("prizesText");
    const imgSrc = $button.data("prizesImg");

    $("#modal-title").text(title);
    $("#modal-text").html(text);
    $("#modal-image").attr({
      src: imgSrc,
      alt: title,
    });

    $modal.addClass("is-open").attr("aria-hidden", "false");
    $("body").css("overflow", "hidden");
  };

  const closeModal = function () {
    $modal.removeClass("is-open").attr("aria-hidden", "true");
    $("body").css("overflow", "");
  };

  $openButtons.on("click", function (e) {
    e.preventDefault();
    openModal.call(this);
  });

  $closeButtons.on("click", function (e) {
    e.preventDefault();
    closeModal();
  });

  // オーバーレイクリックで閉じる（modal自体をクリックし、内側要素は除外）
  $modal.on("click", function (e) {
    if (e.target === this) {
      closeModal();
    }
  });

  // ESCキーで閉じる
  $(document).on("keydown", function (e) {
    if (e.key === "Escape" && $modal.hasClass("is-open")) {
      closeModal();
    }
  });

  // spots-swiper
  const spotsSwiper = new Swiper(".js-spots-swiper", {
    slidesPerView: "auto",
    spaceBetween: 16,
    centeredSlides: true,
    loop: true,
    watchOverflow: false,

    keyboard: {
      enabled: true,
    },
    navigation: {
      nextEl: ".spots__swiper-button-next",
      prevEl: ".spots__swiper-button-prev",
    },

    breakpoints: {
      900: {
        spaceBetween: 32,
        centeredSlides: false,
      },
    },
  });

  // qa-accordion
  $(".qa__list-item.is-open .qa__answer").show();

  $(".js-accordion").on("click", function () {
    const $item = $(this).closest(".qa__list-item");
    const $answer = $item.find(".qa__answer").first();

    if ($item.hasClass("is-open")) {
      $item.removeClass("is-open");
      $answer.stop(true, true).slideUp(400);
    } else {
      $item.addClass("is-open");
      $answer.stop(true, true).slideDown(400);
    }
  });

  // contact 入力エラー時（jQuery）
  const $form = $(".contact__form");
  if ($form.length) {
    const $fields = $form.find(
      ".form-text, .form-select, .form-textarea, .form-checkbox__input"
    );

    const setState = ($el, opts) => {
      const showError = !!(opts && opts.showError);

      const el = $el.get(0);
      if (!el) return;

      const $wrapper = $el.hasClass("form-checkbox__input")
        ? $el.closest(".form-checkbox")
        : $el.closest(".form-field__item");

      if (!$wrapper.length) return;

      const isInvalid = !el.checkValidity();
      $wrapper.toggleClass("is-error", showError && isInvalid);
    };

    $fields.each(function () {
      const $el = $(this);

      // 初期状態はエラーを出さない
      setState($el, { showError: false });

      $el.on("blur", function () {
        $el.data("touched", true);
        setState($el, { showError: true });
      });

      $el.on("input", function () {
        if ($el.hasClass("form-checkbox__input")) return;
        const touched = $el.data("touched") === true;
        setState($el, { showError: touched });
      });

      $el.on("change", function () {
        if ($el.hasClass("form-select") || $el.hasClass("form-checkbox__input")) {
          $el.data("touched", true);
        }
        const touched = $el.data("touched") === true;
        setState($el, { showError: touched });
      });
    });

    $form.on("submit", function (e) {
      let hasError = false;

      $fields.each(function () {
        const $el = $(this);
        $el.data("touched", true);

        const el = $el.get(0);
        const ok = el ? el.checkValidity() : true;

        setState($el, { showError: true });
        if (!ok) hasError = true;
      });

      if (hasError) {
        e.preventDefault();
        const $firstInvalid = $form.find(":invalid").first();
        if ($firstInvalid.length) $firstInvalid.trigger("focus");
      } else {
        e.preventDefault();
        alert("送信が完了しました。お問い合わせありがとうございました。");

        this.reset();

        $fields.each(function () {
          const $el = $(this);
          $el.removeData("touched");
          setState($el, { showError: false });
        });
      }
    });
  }

  // トップページへ戻る（jQuery）
  const $backToTop = $(".page-top");
  if ($backToTop.length) {
    $backToTop.on("click", function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });

    // スクロールでトップページ表示
    $(window).on("scroll", function () {
      if ($(window).scrollTop() > 300) {
        $backToTop.addClass("is-show");
      } else {
        $backToTop.removeClass("is-show");
      }
    });
  }

  // 各セクションへのスムーススクロール（jQuery）
  const $navLinks = $(
    ".header__nav-list a, .header__drawer-list a, .header__nav-button a, .fv__device-btn a, .about__btn a"
  );

  $navLinks.on("click", function (e) {
    const href = $(this).attr("href");
    if (!href || href.charAt(0) !== "#") return;

    e.preventDefault();

    const $target = $(href);
    if (!$target.length) return;

    const headerOffset = headerH;
    const top = $target.offset().top - headerOffset;


    $("html, body").stop(true, false).animate({ scrollTop: top }, 500);
  });
});
