// Встановлюємо 3D-перспективу для контейнера з пелюстками
TweenLite.set("#petals", { perspective:600 })

// Центруємо всі зображення по осі X та Y
TweenLite.set("img", { xPercent:"-50%", yPercent:"-50%" })

// Кількість пелюсток
var total = 50;

// Отримуємо контейнер, у якому будуть пелюстки
var warp = document.getElementById("petals"),

// Ширина та висота вікна браузера
w = window.innerWidth,
h = window.innerHeight;

// Створюємо 50 пелюсток
for (i = 0; i < total; i++) {

    // Створюємо новий div
    var Div = document.createElement('div');

    // Встановлюємо клас та випадкову позицію
    TweenLite.set(Div, { 
        attr: { class:'dot' }, // клас для стилів
        x:R(0,w),              // випадкова позиція по горизонталі
        y:R(-200,-150),        // початок падіння зверху
        z:R(-200,200)          // випадкова глибина (3D)
    });

    // Додаємо пелюстку в контейнер
    warp.appendChild(Div);

    // Запускаємо анімацію для цієї пелюстки
    animm(Div);
}

// Функція анімації пелюстки
function animm(elm) {

    // Падіння пелюстки вниз
    TweenMax.to(elm,R(6,15), {
        y:h+100,              // рух донизу за межі екрану
        ease:Linear.easeNone, // рівномірний рух
        repeat:-1,            // повторювати нескінченно
        delay:-15
    });

    // Рух вліво-вправо + обертання
    TweenMax.to(elm,R(4,8), {
        x:'+=100',            // зміщення по X
        rotationZ:R(0,180),   // обертання
        repeat:-1,
        yoyo:true,            // рух назад
        ease:Sine.easeInOut
    });

    // 3D обертання
    TweenMax.to(elm,R(2,8), {
        rotationX:R(0,360),
        rotationY:R(0,360),
        repeat:-1,
        yoyo:true,
        ease:Sine.easeInOut,
        delay:-5
    });
};

// Функція генерації випадкового числа
function R(min,max) {
    return min + Math.random() * (max-min)
};

var typed = new Typed('#text', {

    strings: [
        'Бажаю щястя, бути завжди здоровою, завжди бути красивою ще успіху і бути найщясливішою '
    ],

    startDelay: 3000, 
    typeSpeed: 50,    
    backSpeed: 0,     
    fadeOut: true,   
    loop: false,      
    showCursor: false,

    onComplete: function() {

        var author = document.getElementById("author");
        author.style.opacity = 1;
    }
});