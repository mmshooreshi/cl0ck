// یک بلوک بسته تا فضای نام گلوبال آلوده نشود
(function () {
    // فقط یک‌بار گرفتن عنصر
    const clock = document.getElementById("clock");

    // اضافه کردن صفر در صورت نیاز
    function addZero(number) {
        return number < 10 ? "0" + number : number;
    }

    // تولید یک رنگ رندوم که خیلی روشن نباشد (تا خوانایی حفظ شود)
    function getRandomColor() {
        const hex = '0123456789ABCDEF';
        let color;
        // تلاش چندباره تا رنگ خیلی روشن نباشد
        do {
            color = '#';
            for (let i = 0; i < 6; i++) {
                color += hex[Math.floor(Math.random() * 16)];
            }
        } while (isTooLight(color));
        return color;
    }

    // بررسی روشن بودن خیلی زیاد رنگ (ساده با تبدیل به نورسنجی)
    function isTooLight(hexColor) {
        // تبدیل به RGB
        const r = parseInt(hexColor.substr(1, 2), 16);
        const g = parseInt(hexColor.substr(3, 2), 16);
        const b = parseInt(hexColor.substr(5, 2), 16);
        // محاسبه روشنایی طبق فرمول ساده (perceived luminance)
        const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
        return luminance > 200; // اگر خیلی روشن بود دوباره بگیر
    }

    function updateClock() {
        // اگر تب فعال نیست، اجرا نکنیم (صرفه‌جویی)
        if (document.visibilityState === 'hidden') return;

        const now = new Date();
        const hour = addZero(now.getHours());
        const minute = addZero(now.getMinutes());
        const seconds = addZero(now.getSeconds());

        clock.textContent = `${hour}:${minute}:${seconds}`;
        clock.style.color = getRandomColor();
    }

    // اجرا فوری و سپس هر ثانیه
    updateClock();
    setInterval(updateClock, 1000);
})();
