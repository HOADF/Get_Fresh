// script.js
document.addEventListener('DOMContentLoaded', () => {
  // год в футере
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // плавная прокрутка к якорям
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(!href || href === '#') return;
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // Демоформа: имитация без отправки, хранения или вывода введённых данных.
  const demoSubmit = document.getElementById("demoSubmit");
  if (demoSubmit) demoSubmit.addEventListener("click", () => {
    document.getElementById("demoStatus").textContent = "Демонстрационный режим: данные не отправлены.";
    document.querySelectorAll("#contact-form input, #contact-form textarea").forEach(field => { field.value = ""; });
  });

  // добавим простой эффект: при скролле — хедер получает тень
  const header = document.getElementById('header');
  const onScroll = () => {
    if(window.scrollY > 60) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll);
  onScroll();
});
