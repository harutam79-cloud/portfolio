const ham = document.querySelector('.hamburger');
const menu = document.querySelector('.sp-nav');
ham.addEventListener('click',() => {
    ham.classList.toggle('active');
    menu.classList.toggle('open');
});



window.addEventListener("load", function () {

  const loading = document.getElementById("loading");
  const visited = sessionStorage.getItem("visited");

  if (visited) {

    // 2回目以降
    loading.classList.add("is-hidden");
    document.body.classList.add("loaded");
    document.body.classList.add("hero-visible");

  } else {

    // 初回だけ
    setTimeout(function () {

      // ① Loading画面を消す
      loading.classList.add("is-hidden");

      // ② ナビゲーションを表示
      setTimeout(function () {
        document.body.classList.add("loaded");
      }, 200);

      // ③ メインビジュアルを表示
      setTimeout(function () {
        document.body.classList.add("hero-visible");
      }, 500);

      sessionStorage.setItem("visited", "true");

    }, 2500);

  }

});




const scrollIndicator = document.querySelector(".scroll-indicator");
const backButtons = document.querySelectorAll(".back");

if (scrollIndicator && backButtons.length > 0) {

    const observer = new IntersectionObserver((entries) => {

        const isBackButtonVisible = entries.some(
            entry => entry.isIntersecting
        );

        if (isBackButtonVisible) {
            scrollIndicator.classList.add("is-hidden");
        } else {
            scrollIndicator.classList.remove("is-hidden");
        }

    }, {
        threshold: 0.1
    });

    backButtons.forEach(button => {
        observer.observe(button);
    });
}