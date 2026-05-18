// =============================================
// HIGHBERRY — SCRIPT.JS
// =============================================

document.addEventListener("DOMContentLoaded", () => {

// =====================================================
// HEADER COLOR CHANGE ON SCROLL
// ВСТАВЬ В КОНЕЦ script.js
// =====================================================

document.addEventListener("DOMContentLoaded", function () {
    const header = document.querySelector(".main-header");

    function toggleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    toggleHeaderScroll();
    window.addEventListener("scroll", toggleHeaderScroll);
});
    // =============================================
    // 1. ПЕРЕКЛАДИ
    // =============================================
    const translations = {
        ua: {
            hero_title: "ВИРОЩЕНО ТА <br> ЗАМОРОЖЕНО <br> В УКРАЇНІ",
            company: "КОМПАНІЯ", growing: "ВИРОЩУВАННЯ", production: "ВИРОБНИЦТВО",
            products: "ПРОДУКЦІЯ", fresh: "Fresh", frozen: "Frozen",
            retail: "Роздрібні бренди", news: "НОВИНИ", events: "Події",
            gallery: "Галерея", useful: "Корисно та цікаво", contacts: "КОНТАКТИ",
            for_ua: "для України", for_world: "для інших країн"
        },
        en: {
            hero_title: "GROWN AND <br> FROZEN <br> IN UKRAINE",
            company: "COMPANY", growing: "GROWING", production: "PRODUCTION",
            products: "PRODUCTS", fresh: "Fresh", frozen: "Frozen",
            retail: "Retail Brands", news: "NEWS", events: "Events",
            gallery: "Gallery", useful: "Tips & Interesting", contacts: "CONTACTS",
            for_ua: "for Ukraine", for_world: "for other countries"
        },
        pl: {
            hero_title: "UPRAWIANE I <br> MROŻONE <br> NA UKRAINIE",
            company: "FIRMA", growing: "UPRAWA", production: "PRODUKCJA",
            products: "PRODUKTY", fresh: "Świeże", frozen: "Mrożone",
            retail: "Marki detaliczne", news: "NOWOŚCI", events: "Wydarzenia",
            gallery: "Galeria", useful: "Pomocne", contacts: "KONTAKT",
            for_ua: "dla Ukrainy", for_world: "dla innych krajów"
        },
        de: {
            hero_title: "GEWACHSEN UND <br> GEFROREN <br> IN DER UKRAINE",
            company: "FIRMA", growing: "ANBAU", production: "PRODUKTION",
            products: "PRODUKTE", fresh: "Frisch", frozen: "Gefroren",
            retail: "Einzelhandel", news: "NEWS", events: "Termine",
            gallery: "Galerie", useful: "Nützlich", contacts: "KONTAKT",
            for_ua: "für Ukraine", for_world: "für andere Länder"
        }
    };

    function updateLanguage(lang) {
        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            if (translations[lang]?.[key]) el.innerHTML = translations[lang][key];
        });
        document.querySelectorAll('.lang-item').forEach(item => {
            item.classList.toggle('active', item.getAttribute('data-lang') === lang);
        });
        localStorage.setItem('preferredLang', lang);
    }

    document.querySelectorAll('.lang-item').forEach(item => {
        item.addEventListener('click', () => updateLanguage(item.getAttribute('data-lang')));
    });

    updateLanguage(localStorage.getItem('preferredLang') || 'ua');


    // =============================================
    // 2. HEADER SCROLL
    // =============================================
    const header = document.querySelector('.main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 80);
        });
    }


    // =============================================
    // 3. БІЧНЕ МЕНЮ
    // =============================================
    const menuSide = document.getElementById('menu-side');
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-btn');
    const overlay = document.getElementById('overlay');

    if (menuSide && menuBtn) {
        const menuItems = menuSide.querySelectorAll('.menu-list li');

        const openMenu = () => {
            menuSide.classList.add('open');
            overlay.classList.add('visible');
            menuItems.forEach((item, i) => setTimeout(() => item.classList.add('show'), i * 80));
        };

        const closeMenu = () => {
            menuSide.classList.remove('open');
            overlay.classList.remove('visible');
            menuItems.forEach(item => item.classList.remove('show'));
        };

        menuBtn.onclick = openMenu;
        if (closeBtn) closeBtn.onclick = closeMenu;
        if (overlay) overlay.onclick = closeMenu;

        document.querySelectorAll('.has-submenu').forEach(item => {
            const row = item.querySelector('.menu-link-row');
            if (row) {
                row.addEventListener('click', (e) => {
                    e.preventDefault();
                    document.querySelectorAll('.has-submenu').forEach(other => {
                        if (other !== item) other.classList.remove('active-sub');
                    });
                    item.classList.toggle('active-sub');
                });
            }
        });
    }


    // =============================================
    // 4. ПЛАВНИЙ СКРОЛ
    // =============================================
    const scrollBtn = document.getElementById('scroll-to-next');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', () => {
            const target = document.getElementById('map-section');
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    }


    // =============================================
    // 5. ВСТУПНА АНІМАЦІЯ
    // =============================================
    const panels = document.querySelectorAll('.panel');
    let currentStep = 0;

    const runIntro = () => {
        if (currentStep < panels.length - 1) {
            panels[currentStep].classList.remove('active');
            currentStep++;
            panels[currentStep].classList.add('active');
            setTimeout(runIntro, 1200);
        }
    };

    if (panels.length > 0) setTimeout(runIntro, 1000);

    const step4 = document.getElementById('step4');
    if (step4) {
        step4.addEventListener('click', () => {
            const intro = document.getElementById('intro');
            const content = document.getElementById('site-content');
            if (intro) { intro.style.opacity = '0'; }
            setTimeout(() => {
                if (intro) intro.style.display = 'none';
                if (content) content.classList.remove('hidden');
            }, 800);
        });
    }


    // =============================================
    // 6. СВІЖА ПРОДУКЦІЯ — АКОРДЕОН
    // =============================================
    const productData = {
        strawberry:   { img: "Полуниця.svg",   title: "ПОЛУНИЦЯ",            desc: "Площа 41 га · Врожайність ≈ 1394 т · Сорт: Хоней, Алегро, Флоренс · червень–липень" },
        raspberry:    { img: "Малина.png",      title: "МАЛИНА",              desc: "Площа 25,3 га · Врожайність ≈ 200 т · Сорт: Полка, Херітейдж, Полана · серпень–жовтень" },
        cherry:       { img: "Вишня.png",       title: "ВИШНЯ",               desc: "Площа 88,2 га · Врожайність ≈ 1000 т · Сорт: Лутовка, Ерді, Дебрецена · липень" },
        cauliflower:  { img: "Капуста.png",     title: "ЦВІТНА КАПУСТА",      desc: "Площа 18 га · Врожайність ≈ 100 т · Сорт: Ардей · липень, жовтень, листопад" },
        brussels:     { img: "Брюсельська.png", title: "БРЮСЕЛЬСЬКА КАПУСТА", desc: "Площа 6 га · Врожайність ≈ 100 т · Сорт: Профітус, Абакус · вересень–жовтень" },
        broccoli:     { img: "Броколі большая фото.png", title: "БРОКОЛІ",    desc: "Площа 45 га · Врожайність ≈ 800 т · Сорт: Монако, Партеон, Вавілон · червень–жовтень" },
        pepper:       { img: "Перець.png",      title: "ПЕРЕЦЬ СОЛОДКИЙ",     desc: "Площа 7 га · Врожайність ≈ 400 т · Сорт: Геркулес, Абей, Амаретто · серпень–вересень" },
        plum_tomato:  { img: "Сливка.png",      title: "ПОМИДОРИ СЛИВКА",     desc: "Площа 4 га · Врожайність ≈ 400 т · Сорт: Ред Скай · серпень–жовтень" },
        cherry_tomato:{ img: "Чері.png",        title: "ПОМИДОРИ ЧЕРІ",       desc: "Площа 1 га · Врожайність ≈ 60 т · серпень–жовтень" },
        onion:        { img: "Цибуля.png",      title: "ЦИБУЛЯ РІПЧАСТА",     desc: "Площа 9 га · Врожайність ≈ 1000 т · Сорт: Камперо, Сафран · серпень–вересень" },
        leek:         { img: "Порей.png",       title: "ЦИБУЛЯ ПОРЕЙ",        desc: "Площа 1 га · Врожайність ≈ 50 т · Сорт: Тітус, Крептон · жовтень–листопад" },
        carrot:       { img: "Морква.png",      title: "МОРКВА",              desc: "Площа 10 га · Врожайність ≈ 1000 т · Сорт: Абако, Бангор, Болівар · вересень" },
        celery:       { img: "Селера.png",      title: "КОРІНЬ СЕЛЕРИ",       desc: "Площа 0,2 га · Врожайність ≈ 300 т · жовтень–листопад" },
        parsley:      { img: "Петрушка.png",    title: "КОРІНЬ ПЕТРУШКИ",     desc: "Площа 0,2 га · Врожайність ≈ 200 т · жовтень–листопад" },
        beans:        { img: "Квасоля.png",     title: "КВАСОЛЯ СТРУЧКОВА",   desc: "Площа 0,6 га · Врожайність ≈ 3 т · вересень" }
    };

    const listItems = Array.from(document.querySelectorAll(".product-list li"));
    const productImage = document.getElementById("product-main-img");
    const productListEl = document.getElementById("product-list");

    /**
     * Оновлює лінію та крапки для product-list
     */
    function updateProductLine(activeIndex) {
        if (!productListEl || listItems.length === 0) return;

        listItems.forEach(li => {
            li.classList.remove('passed', 'active');
        });

        if (activeIndex < 0) {
            productListEl.style.setProperty('--line-height', '0px');
            return;
        }

        listItems[activeIndex].classList.add('active');

        for (let i = 0; i < activeIndex; i++) {
            listItems[i].classList.add('passed');
        }

        const recalcHeight = () => {
            const activeLi = listItems[activeIndex];
            if (!activeLi) return;

            let offset = 0;
            for (let i = 0; i < activeIndex; i++) {
                offset += listItems[i].offsetHeight;
            }

            // лінія йде до центру активного елемента (dot находиться на top: 5px + 6px від центру точки)
            const lineHeight = offset + 11;

            productListEl.style.setProperty('--line-height', `${lineHeight}px`);
        };

        setTimeout(recalcHeight, 50);
        setTimeout(recalcHeight, 400);
    }

    listItems.forEach(li => {
        const key = li.dataset.product;
        const product = productData[key];
        if (!product) return;
        const contentEl = li.querySelector('.content');
        if (!contentEl) return;
        let p = contentEl.querySelector('p');
        let a = contentEl.querySelector('a');
        if (!p) { p = document.createElement('p'); contentEl.appendChild(p); }
        if (!a) { a = document.createElement('a'); a.href = '#'; contentEl.appendChild(a); }
        p.textContent = product.desc;
        a.textContent = 'ДЕТАЛЬНІШЕ →';
    });

    if (listItems.length > 0) {
        if (productImage && productData['strawberry']) {
            productImage.src = productData['strawberry'].img;
        }
        requestAnimationFrame(() => updateProductLine(0));
    }

    listItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            const key = item.dataset.product;
            const product = productData[key];

            if (product && productImage) {
                productImage.style.opacity = '0';
                setTimeout(() => {
                    productImage.src = product.img;
                    productImage.style.opacity = '1';
                }, 200);
            }

            updateProductLine(index);
        });
    });


    // =============================================
    // 7. ВИРОЩУВАННЯ — КАРТА
    // =============================================
    const mapItems = document.querySelectorAll(".map-item");

    mapItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.stopPropagation();

            if (item.classList.contains("active")) {
                item.classList.remove("active");
                return;
            }

            mapItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");

            let box = item.querySelector(".item-box");
            if (!box) {
                box = document.createElement("div");
                box.className = "item-box";
                item.appendChild(box);
            }

            const dataText = item.getAttribute("data-text") || "";
            const parts = dataText.split("—");
            const name = (parts[0] || "").trim();
            const hectares = (parts[1] || "").trim();
            box.innerHTML = `<b>${name}</b><span>${hectares}</span>`;
        });
    });

    document.addEventListener("click", () => mapItems.forEach(i => i.classList.remove("active")));


    // =============================================
    // 8. ЗАМОРОЖЕНА — АКОРДЕОН
    // =============================================
    const frozenItems = document.querySelectorAll('.frozen-accordion .accordion-item');
    const frozenImages = document.querySelectorAll('.frozen-img');
    const frozenAccordionList = document.querySelector('.frozen-accordion');

    function activateFrozenItem(item) {
        const allItems = Array.from(frozenItems);
        const itemIndex = allItems.indexOf(item);

        frozenItems.forEach((i, idx) => {
            i.classList.remove('active', 'passed');
            if (idx < itemIndex) i.classList.add('passed');
        });

        item.classList.add('active');

        const targetId = item.getAttribute('data-target');
        frozenImages.forEach(img => {
            img.classList.toggle('active', img.id === targetId);
        });

        updateFrozenLine();
    }

    function updateFrozenLine() {
        if (!frozenAccordionList) return;
        const activeItem = frozenAccordionList.querySelector('.accordion-item.active');
        if (!activeItem) return;

        let offset = 0;
        let found = false;

        frozenItems.forEach((item) => {
            if (item === activeItem) {
                found = true;
            } else if (!found) {
                offset += item.offsetHeight;
            }
        });

        // лінія до центру активного елемента (11px до центру точки)
        const lineHeight = offset + 11;
        frozenAccordionList.style.setProperty('--line-height', `${lineHeight}px`);
    }

    frozenItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            activateFrozenItem(item);
        });
    });

    const firstFrozen = document.querySelector('.frozen-accordion .accordion-item');
    if (firstFrozen) {
        setTimeout(() => {
            activateFrozenItem(firstFrozen);
        }, 50);
    }


    // =============================================
    // 9. ТЕХНОЛОГІЧНІ ПРОЦЕСИ — АКОРДЕОН
    // =============================================
    const processData = {
        washing:     { img: "миття та сушка.png",    desc: "Ми використовуємо сучасні системи миття, які гарантують видалення забруднень з дотриманням санітарних норм." },
        cleaning:    { img: "очищення.png",           desc: "Процес видалення шкірки, зайвих частин або дефектів із використанням сучасного обладнання." },
        blanching:   { img: "бланшування.png",        desc: "Короткочасна термічна обробка для інактивації ферментів і збереження кольору та структури продукту." },
        pitting:     { img: "видалення кісточки.png", desc: "Автоматизоване видалення кісточок або серцевин при збереженні цілісності плоду." },
        cutting:     { img: "нарізка.png",            desc: "Нарізка продукції на кубики, слайси або сегменти заданого розміру з високою точністю." },
        glazing:     { img: "глазурування.png",       desc: "Нанесення тонкого шару льоду для захисту від дегідратації та окислення." },
        crushing:    { img: "шнекування.png",         desc: "Процес подрібнення або перемішування продукції за допомогою шнекових систем." },
        calibration: { img: "калібрування.png",       desc: "Сортування продукції за розміром та якістю за допомогою калібрувальних машин." },
        inspection:  { img: "ручна.png",              desc: "Кінцевий візуальний контроль якості продукції працівниками на конвеєрній лінії." },
        packaging:   { img: "фасування.png",          desc: "Фасування готової замороженої продукції в індустріальну або роздрібну тару." }
    };

    const processItems = document.querySelectorAll(".freeze-process .accordion-item");
    const processAccordionList = document.querySelector(".freeze-process .accordion-items-list");
    const processMainImg = document.getElementById("process-image");

    function activateProcess(item) {
        const key = item.dataset.product;
        const data = processData[key];
        if (!data) return;

        const allItems = Array.from(processItems);
        const activeIndex = allItems.indexOf(item);

        allItems.forEach((el, i) => {
            el.classList.remove("active", "passed");
            const c = el.querySelector(".accordion-content");
            if (c) c.innerHTML = "";

            if (i < activeIndex) {
                el.classList.add("passed");
            }
        });

        item.classList.add("active");

        if (processMainImg) {
            processMainImg.style.opacity = '0';
            setTimeout(() => {
                processMainImg.src = data.img;
                processMainImg.style.opacity = '1';
            }, 180);
        }

        const contentBox = item.querySelector(".accordion-content");
        if (contentBox) {
            contentBox.innerHTML = `<p>${data.desc}</p><a href="#" class="details-link">ДЕТАЛЬНІШЕ →</a>`;
        }

        updateProcessLine();
    }

    function updateProcessLine() {
        if (!processAccordionList) return;
        const activeItem = processAccordionList.querySelector('.accordion-item.active');
        if (!activeItem) return;

        let offset = 0;
        let found = false;

        processItems.forEach((item) => {
            if (item === activeItem) {
                found = true;
            } else if (!found) {
                offset += item.offsetHeight;
            }
        });

        // лінія до центру активного елемента (11px до центру точки)
        const lineHeight = offset + 11;
        processAccordionList.style.setProperty('--line-height', `${lineHeight}px`);
    }

    processItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            activateProcess(item);
        });
    });

    const firstProcess = document.querySelector(".freeze-process .accordion-item");
    if (firstProcess) {
        setTimeout(() => {
            activateProcess(firstProcess);
        }, 50);
    }


   // =============================================
   // 10. ВІДЕО ПЛЕЄР
   // =============================================
   const video = document.getElementById('process-video');
   const playBtn = document.getElementById('play-btn');

   if (video && playBtn) {

       // Відтворення відео
       playBtn.addEventListener('click', () => {
           video.play();
           video.controls = true;
           playBtn.parentElement.classList.add('video-playing');
       });

       // При паузі показуємо кнопку
       video.addEventListener('pause', () => {
           playBtn.parentElement.classList.remove('video-playing');
       });

       // Після завершення відео
       video.addEventListener('ended', () => {
           playBtn.parentElement.classList.remove('video-playing');
           video.controls = false;
       });
   }
    // =============================================
    // 11. LEARN MORE → SCROLL
    // =============================================
    document.querySelector('.learn-more')?.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' });
    });


    // =============================================
    // 12. PRODUCT SLIDER (growing.html)
    // =============================================
    initProductSlider();


    // =============================================
    // RESIZE LISTENER - оновлення акордеонів
    // =============================================
    window.addEventListener('resize', () => {
        if (frozenAccordionList && frozenAccordionList.querySelector('.accordion-item.active')) {
            updateFrozenLine();
        }
        if (processAccordionList && processAccordionList.querySelector('.accordion-item.active')) {
            updateProcessLine();
        }
        if (listItems.length > 0) {
            const activeIndex = listItems.findIndex(li => li.classList.contains('active'));
            if (activeIndex >= 0) {
                setTimeout(() => updateProductLine(activeIndex), 50);
            }
        }
    });

});


// =============================================
// GROWING PAGE: відео-модал
// =============================================

function openVideo() {
    const modal = document.getElementById("videoModal");
    const video = document.getElementById("videoPlayer");
    if (modal && video) {
        modal.style.display = "flex";
        video.play();
    }
}

function closeVideo() {
    const modal = document.getElementById("videoModal");
    const video = document.getElementById("videoPlayer");
    if (modal && video) {
        modal.style.display = "none";
        video.pause();
        video.currentTime = 0;
    }
}

window.addEventListener('click', (event) => {
    const modal = document.getElementById("videoModal");
    if (modal && event.target === modal) closeVideo();
});


// =============================================
// PRODUCT SLIDER — growing.html
// =============================================
function initProductSlider() {
    const sliderEl = document.getElementById('product-slider');
    if (!sliderEl) return;

    const productsSlider = [
        {
            key: 'strawberry',
            name: 'ПОЛУНИЦЯ',
            img: 'Полуниця.svg',
            area: '41 га',
            areaLabel: 'СІЛЬГОСП&shy;ЗЕМЕЛЬ',
            yield: '≈1394 т/рік',
            yieldLabel: 'ВИРОБЛЯЄТЬСЯ',
            icon1: 'полуниця вирощування.png',
        },
        {
            key: 'raspberry',
            name: 'МАЛИНА',
            img: 'Малина.png',
            area: '25,3 га',
            areaLabel: 'СІЛЬГОСП&shy;ЗЕМЕЛЬ',
            yield: '≈200 т/рік',
            yieldLabel: 'ВИРОБЛЯЄТЬСЯ',
            icon1: 'малина вирощування.png',
        },
        {
            key: 'cherry',
            name: 'ВИШНЯ',
            img: 'Вишня.png',
            area: '88,2 га',
            areaLabel: 'СІЛЬГОСП&shy;ЗЕМЕЛЬ',
            yield: '≈1000 т/рік',
            yieldLabel: 'ВИРОБЛЯЄТЬСЯ',
            icon1: 'вишня вирощування.png',
        },
        {
            key: 'broccoli',
            name: 'БРОКОЛІ',
            img: 'Броколі большая фото.png',
            area: '45 га',
            areaLabel: 'СІЛЬГОСП&shy;ЗЕМЕЛЬ',
            yield: '≈800 т/рік',
            yieldLabel: 'ВИРОБЛЯЄТЬСЯ',
            icon1: 'броколі вирощування.png',
        },
        {
            key: 'cauliflower',
            name: 'ЦВІТНА КАПУСТА',
            img: 'Капуста.png',
            area: '18 га',
            areaLabel: 'СІЛЬГОСП&shy;ЗЕМЕЛЬ',
            yield: '≈100 т/рік',
            yieldLabel: 'ВИРОБЛЯЄТЬСЯ',
            icon1: 'цвітна вирощування.png',
        },
        {
            key: 'brussels',
            name: 'БРЮСЕЛЬСЬКА КАПУСТА',
            img: 'Брюсельська.png',
            area: '6 га',
            areaLabel: 'СІЛЬГОСП&shy;ЗЕМЕЛЬ',
            yield: '≈100 т/рік',
            yieldLabel: 'ВИРОБЛЯЄТЬСЯ',
            icon1: 'брюсельська вирощування.png',
        },
        {
            key: 'pepper',
            name: 'ПЕРЕЦЬ СОЛОДКИЙ',
            img: 'Перець.png',
            area: '7 га',
            areaLabel: 'СІЛЬГОСП&shy;ЗЕМЕЛЬ',
            yield: '≈400 т/рік',
            yieldLabel: 'ВИРОБЛЯЄТЬСЯ',
            icon1: 'перець вирощування.png',
        },
        {
            key: 'onion',
            name: 'ЦИБУЛЯ',
            img: 'Цибуля.png',
            area: '10 га',
            areaLabel: 'СІЛЬГОСП&shy;ЗЕМЕЛЬ',
            yield: '≈1050 т/рік',
            yieldLabel: 'ВИРОБЛЯЄТЬСЯ',
            icon1: 'цибуля вирощування.png',
        },
        {
            key: 'carrot',
            name: 'МОРКВА',
            img: 'Морква.png',
            area: '10 га',
            areaLabel: 'СІЛЬГОСП&shy;ЗЕМЕЛЬ',
            yield: '≈1000 т/рік',
            yieldLabel: 'ВИРОБЛЯЄТЬСЯ',
            icon1: 'корнеплоди вирощування.png',
        },
        {
            key: 'beans',
            name: 'КВАСОЛЯ СТРУЧКОВА',
            img: 'Квасоля.png',
            area: '0,6 га',
            areaLabel: 'СІЛЬГОСП&shy;ЗЕМЕЛЬ',
            yield: '≈3 т/рік',
            yieldLabel: 'ВИРОБЛЯЄТЬСЯ',
            icon1: 'квасоля вирощування.png',
        },
    ];

    const SLIDE_DURATION = 2000;
    let currentSlide = 0;
    let isAnimating = false;
    let autoTimer = null;

    const trackEl     = sliderEl.querySelector('.pslider__track');
    const dotsEl      = sliderEl.querySelector('.pslider__dots');
    const infoEl      = sliderEl.querySelector('.pslider__info');
    const prevBtn     = sliderEl.querySelector('.pslider__arrow--prev');
    const nextBtn     = sliderEl.querySelector('.pslider__arrow--next');

    productsSlider.forEach((p, i) => {
        const slide = document.createElement('div');
        slide.className = 'pslider__slide';
        slide.innerHTML = `
            <img src="${p.img}" alt="${p.name}" class="pslider__img">
            <div class="pslider__label">${p.name}</div>
        `;
        trackEl.appendChild(slide);

        const dot = document.createElement('div');
        dot.className = 'pslider__dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goTo(i, true));
        dotsEl.appendChild(dot);
    });

    const slides = trackEl.querySelectorAll('.pslider__slide');
    const dots   = dotsEl.querySelectorAll('.pslider__dot');

    function renderDots(idx) {
        dots.forEach((d, i) => {
            d.classList.toggle('active', i === idx);
            d.classList.toggle('passed', i < idx);
        });
        const dotsBar = dotsEl.querySelector('.pslider__dots-line');
        if (dotsBar) {
            const activeDot = dots[idx];
            const firstDot  = dots[0];
            if (activeDot && firstDot) {
                const lineWidth = activeDot.offsetLeft - firstDot.offsetLeft + activeDot.offsetWidth / 2;
                dotsBar.style.width = lineWidth + 'px';
            }
        }
    }

    function renderInfo(p) {
        infoEl.classList.remove('info-visible');
        infoEl.classList.add('info-hidden');

        setTimeout(() => {
            infoEl.innerHTML = `
                <div class="pslider__info-thumb">
                    <img src="${p.img}" alt="${p.name}">
                </div>
                <div class="pslider__info-body">
                    <h3 class="pslider__info-title">${p.name}</h3>
                    <div class="pslider__info-stats">
                        <div class="pslider__stat">
                            <div class="pslider__stat-icon"><img src="${p.icon1}" alt=""></div>
                            <div class="pslider__stat-data">
                                <b>${p.area}</b>
                                <span>${p.areaLabel}</span>
                            </div>
                        </div>
                        <div class="pslider__stat">
                            <div class="pslider__stat-icon pslider__stat-icon--factory">
                                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                                    <rect x="2" y="14" width="24" height="12" rx="2" stroke="#6AB354" stroke-width="2"/>
                                    <path d="M2 14L9 8V14L16 8V14L23 8V14" stroke="#6AB354" stroke-width="2"/>
                                    <rect x="10" y="18" width="8" height="8" rx="1" stroke="#6AB354" stroke-width="1.5"/>
                                </svg>
                            </div>
                            <div class="pslider__stat-data">
                                <b>${p.yield}</b>
                                <span>${p.yieldLabel}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            infoEl.classList.remove('info-hidden');
            infoEl.classList.add('info-visible');
        }, 200);
    }

    function goTo(idx, manual = false) {
        if (isAnimating || idx === currentSlide) return;
        isAnimating = true;

        const direction = idx > currentSlide ? 1 : -1;
        const leaving = slides[currentSlide];
        const entering = slides[idx];

        entering.style.transition = 'none';
        entering.style.transform = `translateX(${direction * 100}%)`;
        entering.style.opacity = '1';
        entering.style.zIndex = '2';

        entering.getBoundingClientRect();

        entering.style.transition = `transform ${SLIDE_DURATION}ms cubic-bezier(0.77,0,0.18,1)`;
        leaving.style.transition  = `transform ${SLIDE_DURATION}ms cubic-bezier(0.77,0,0.18,1)`;

        entering.style.transform = 'translateX(0)';
        leaving.style.transform  = `translateX(${-direction * 100}%)`;
        leaving.style.zIndex = '1';

        currentSlide = idx;
        renderDots(idx);

        setTimeout(() => {
            renderInfo(productsSlider[idx]);
        }, SLIDE_DURATION);

        setTimeout(() => {
            leaving.style.transition = 'none';
            leaving.style.transform = 'translateX(100%)';
            leaving.style.zIndex = '1';
            entering.style.zIndex = '2';
            isAnimating = false;
        }, SLIDE_DURATION + 50);

        if (manual) resetAuto();
    }

    function startAuto() {
        autoTimer = setInterval(() => {
            const next = (currentSlide + 1) % productsSlider.length;
            goTo(next);
        }, 5000);
    }

    function resetAuto() {
        clearInterval(autoTimer);
        startAuto();
    }

    slides.forEach((s, i) => {
        s.style.transform = i === 0 ? 'translateX(0)' : 'translateX(100%)';
        s.style.zIndex = i === 0 ? '2' : '1';
    });

    renderDots(0);
    renderInfo(productsSlider[0]);

    let touchStartX = 0;
    trackEl.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    trackEl.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            diff > 0
                ? goTo((currentSlide + 1) % productsSlider.length, true)
                : goTo((currentSlide - 1 + productsSlider.length) % productsSlider.length, true);
        }
    });

    if (prevBtn) prevBtn.addEventListener('click', () => {
        goTo((currentSlide - 1 + productsSlider.length) % productsSlider.length, true);
    });
    if (nextBtn) nextBtn.addEventListener('click', () => {
        goTo((currentSlide + 1) % productsSlider.length, true);
    });

    startAuto();
}


// =============================================
// СТАРИЙ СЛАЙДЕР (growing.html gallery)
// =============================================
document.addEventListener("DOMContentLoaded", () => {
    const slidesContainer = document.querySelector('.slides');
    if (!slidesContainer) return;

    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.querySelector('.arrow.right');
    const prevBtn = document.querySelector('.arrow.left');
    const dotsContainer = document.querySelector('.dots');

    if (!slides.length || !dotsContainer) return;

    let currentIndex = 0;
    let autoTimer = null;

    slides.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.classList.add('slider-dot');
        dot.addEventListener('click', () => { goToSlide(i); resetAuto(); });
        dotsContainer.appendChild(dot);
    });

    const sliderDots = dotsContainer.querySelectorAll('.slider-dot');

    function goToSlide(i) {
        currentIndex = ((i % slides.length) + slides.length) % slides.length;
        slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
        sliderDots.forEach(d => d.classList.remove('active'));
        if (sliderDots[currentIndex]) sliderDots[currentIndex].classList.add('active');
    }

    function startAuto() { autoTimer = setInterval(() => goToSlide(currentIndex + 1), 4000); }
    function resetAuto() { clearInterval(autoTimer); startAuto(); }

    if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(currentIndex + 1); resetAuto(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(currentIndex - 1); resetAuto(); });

    let startX = 0;
    slidesContainer.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    slidesContainer.addEventListener('touchend', e => {
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            diff > 0 ? goToSlide(currentIndex + 1) : goToSlide(currentIndex - 1);
            resetAuto();
        }
    });

    goToSlide(0);
    startAuto();
});