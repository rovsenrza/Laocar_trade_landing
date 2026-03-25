(function () {
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('[data-mobile-menu]');
  var headerTop = document.querySelector('[data-header-top]');
  var modal = document.querySelector('[data-lead-modal]');
  var openModalButtons = document.querySelectorAll('[data-open-lead-modal]');
  var closeModalButton = document.querySelector('[data-lead-modal-close]');

  function setBurgerState(open) {
    if (!toggle) return;
    var bars = toggle.querySelectorAll('span');
    if (bars.length < 3) return;

    bars[0].classList.toggle('translate-y-[10px]', open);
    bars[0].classList.toggle('rotate-45', open);
    bars[1].classList.toggle('opacity-0', open);
    bars[2].classList.toggle('-translate-y-[10px]', open);
    bars[2].classList.toggle('-rotate-45', open);
  }

  function closeMenu() {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', 'false');
    setBurgerState(false);
    menu.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    menu.classList.remove('inset-[86px_4px_auto]');
    menu.classList.add('inset-[94px_4px_auto]');
    if (headerTop) {
      headerTop.classList.remove('max-[1024px]:min-h-[74px]');
      headerTop.classList.remove('max-[1024px]:pb-2');
    }
  }

  if (toggle && menu) {
    closeMenu();

    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      if (open) {
        closeMenu();
        return;
      }
      toggle.setAttribute('aria-expanded', 'true');
      setBurgerState(true);
      menu.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
      menu.classList.remove('inset-[94px_4px_auto]');
      menu.classList.add('inset-[86px_4px_auto]');
      if (headerTop) {
        headerTop.classList.add('max-[1024px]:min-h-[74px]');
        headerTop.classList.add('max-[1024px]:pb-2');
      }
    });

    menu.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') closeMenu();
    });
  }

  function openModal() {
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.hidden = false;
    document.body.classList.add('overflow-hidden');
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.hidden = true;
    document.body.classList.remove('overflow-hidden');
  }

  if (modal) {
    closeModal();

    openModalButtons.forEach(function (button) {
      button.addEventListener('click', openModal);
    });

    if (closeModalButton) {
      closeModalButton.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeModal();
    });
  }

  if (typeof Swiper !== 'undefined' && document.querySelector('.cars-swiper')) {
    new Swiper('.cars-swiper', {
      slidesPerView: 2,
      spaceBetween: 20,
      navigation: {
        nextEl: '.cars-swiper__next',
        prevEl: '.cars-swiper__prev'
      },
      pagination: {
        el: '.cars-swiper__pagination',
        clickable: true
      },
      breakpoints: {
        0: {
          slidesPerView: 1
        },
        1025: {
          slidesPerView: 2
        }
      }
    });
  }

  if (typeof Swiper !== 'undefined' && document.querySelector('.reviews-swiper')) {
    new Swiper('.reviews-swiper', {
      slidesPerView: 2,
      spaceBetween: 10,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },
      loop: true,
      speed: 500,
      pagination: {
        el: '.reviews-swiper__pagination',
        clickable: true
      },
      breakpoints: {
        0: {
          slidesPerView: 1
        },
        1025: {
          slidesPerView: 2
        }
      }
    });
  }

  (function initFaqAccordion() {
    var items = document.querySelectorAll('[data-faq-item]');
    if (!items.length) return;

    function closeItem(item) {
      var btn = item.querySelector('[data-faq-trigger]');
      var body = item.querySelector('[data-faq-body]');
      var iconVertical = item.querySelector('[data-faq-icon-vertical]');

      if (btn) {
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.remove('bg-accent');
        btn.classList.add('bg-panel');
      }
      if (body) body.classList.add('hidden');
      if (iconVertical) iconVertical.classList.remove('opacity-0');
    }

    function openItem(item) {
      var btn = item.querySelector('[data-faq-trigger]');
      var body = item.querySelector('[data-faq-body]');
      var iconVertical = item.querySelector('[data-faq-icon-vertical]');

      if (btn) {
        btn.setAttribute('aria-expanded', 'true');
        btn.classList.remove('bg-panel');
        btn.classList.add('bg-accent');
      }
      if (body) body.classList.remove('hidden');
      if (iconVertical) iconVertical.classList.add('opacity-0');
    }

    function closeAll() {
      items.forEach(function (item) {
        closeItem(item);
      });
    }

    closeAll();

    items.forEach(function (item) {
      var btn = item.querySelector('[data-faq-trigger]');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var isOpen = btn.getAttribute('aria-expanded') === 'true';
        closeAll();
        if (!isOpen) openItem(item);
      });
    });
  })();

  function initCalculator() {
    var calculator = document.getElementById('car-calculator');
    if (!calculator) return;

    var bynToEur = 3.6;
    var rateInfo = document.getElementById('rate-info');

    function calcCustoms(age, engine, price, benefit) {
      var customs = 0;

      if (age === 0) {
        if (price <= 8500) customs = Math.max(price * 0.54, engine * 2.5);
        else if (price <= 16700) customs = Math.max(price * 0.48, engine * 3.5);
        else if (price <= 42300) customs = Math.max(price * 0.48, engine * 5.5);
        else if (price <= 84500) customs = Math.max(price * 0.48, engine * 7.5);
        else if (price <= 169000) customs = Math.max(price * 0.48, engine * 15);
        else customs = Math.max(price * 0.48, engine * 20);
      } else if (age === 1) {
        if (engine <= 1000) customs = engine * 1.5;
        else if (engine <= 1500) customs = engine * 1.7;
        else if (engine <= 1800) customs = engine * 2.5;
        else if (engine <= 2300) customs = engine * 2.7;
        else if (engine <= 3000) customs = engine * 3.0;
        else customs = engine * 3.6;
      } else {
        if (engine <= 1000) customs = engine * 3.0;
        else if (engine <= 1500) customs = engine * 3.2;
        else if (engine <= 1800) customs = engine * 3.5;
        else if (engine <= 2300) customs = engine * 4.8;
        else if (engine <= 3000) customs = engine * 5.0;
        else customs = engine * 5.7;
      }

      if (benefit) customs *= 0.5;
      return customs;
    }

    function setText(id, value) {
      var node = document.getElementById(id);
      if (node) node.innerText = value;
    }

    function calcTotal() {
      var priceByn = parseFloat(document.getElementById('car-price').value) || 0;
      var price = priceByn / bynToEur;
      var engine = parseFloat(document.getElementById('engine').value) || 0;
      var age = parseInt(document.getElementById('car-age').value, 10);
      var benefit = document.getElementById('benefit').checked;
      var place = document.getElementById('place').value;
      var engineTypeEl = document.querySelector('input[name="engine-type"]:checked');
      var engineType = engineTypeEl ? engineTypeEl.value : 'fuel';

      var buyDocs = 0;
      var buyout = 0;
      var auctionFee = 0;
      var delivery = 0;
      var inspection = 0;
      var wagen = 1200;
      var fee = 120;
      var svh = 400;
      var util = age === 0 ? 544.5 : 1089;

      if (place === 'salon') {
        if (price <= 16800) buyDocs = 500;
        else if (price <= 35300) buyDocs = 1000;
        else buyDocs = (price * 1.19 - price) * 0.15;

        if (price <= 42000) buyout = 500;
        else if (price <= 75000) buyout = 700;
        else buyout = 1000;

        delivery = engine <= 1899 ? 1500 : 4500;
        inspection = 200;
      } else if (place === 'person') {
        if (price <= 15000) buyout = 500;
        else if (price <= 30000) buyout = 700;
        else buyout = 1000;

        delivery = engine <= 1899 ? 1500 : 4500;
        inspection = 200;
      }

      var customs = 0;
      if (engineType === 'fuel') customs = calcCustoms(age, engine, price, benefit);

      var bynToEurRate = 1 / bynToEur;
      var wagenEur = wagen * bynToEurRate;
      var feeEur = fee * bynToEurRate;
      var utilEur = util * bynToEurRate;
      var svhEur = svh * bynToEurRate;

      var total = price + buyDocs + buyout + auctionFee + delivery + inspection +
        customs + wagenEur + feeEur + utilEur + svhEur;
      var totalByn = total * bynToEur;

      setText('priceDisplay', priceByn.toFixed(0) + ' BYN');
      setText('buyDocs', (buyDocs * bynToEur).toFixed(0) + ' BYN');
      setText('buyout', (buyout * bynToEur).toFixed(0) + ' BYN');
      setText('auctionFee', 'от ' + (auctionFee * bynToEur).toFixed(0) + ' BYN');
      setText('delivery', 'от ' + (delivery * bynToEur).toFixed(0) + ' BYN');
      setText('inspection', 'от ' + (inspection * bynToEur).toFixed(0) + ' BYN');
      setText('customs', (customs * bynToEur).toFixed(0) + ' BYN');
      setText('wagen', wagen + ' BYN');
      setText('fee', fee + ' BYN');
      setText('util', util + ' BYN');
      setText('svh', svh + ' BYN');
      setText('total', totalByn.toFixed(0) + ' BYN');
    }

    calculator.querySelectorAll('select, input').forEach(function (el) {
      el.addEventListener('input', calcTotal);
      el.addEventListener('change', calcTotal);
    });

    fetch('https://www.nbrb.by/api/exrates/rates/EUR?parammode=2')
      .then(function (response) { return response.json(); })
      .then(function (data) {
        if (data && typeof data.Cur_OfficialRate === 'number') {
          bynToEur = data.Cur_OfficialRate;
          if (rateInfo) rateInfo.innerText = 'Курс НБ РБ: ' + bynToEur + ' BYN';
        }
      })
      .catch(function () {
        if (rateInfo) rateInfo.innerText = 'Не удалось получить курс НБ РБ (используется 3.6 BYN)';
      })
      .finally(function () {
        calcTotal();
      });
  }

  initCalculator();

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeMenu();
      closeModal();
    }
  });
})();
