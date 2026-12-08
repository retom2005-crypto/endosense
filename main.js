/* ==========================================================================
   EndoSense - Global Smooth Page Transition Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. تفعيل تأثير الظهور الانسيابي عند فتح الصفحة
    requestAnimationFrame(() => {
        document.body.classList.add('page-loaded');
    });

    // 2. التقاط الضغط على الروابط لإضافة تأثير الاختفاء الانسيابي
    const links = document.querySelectorAll('a[href]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetUrl = link.getAttribute('href');

            // التأكد من أن الرابط داخلي وليس رابط خارجي أو زِر تعليق (#)
            if (
                targetUrl &&
                !targetUrl.startsWith('#') &&
                !targetUrl.startsWith('javascript:') &&
                !targetUrl.startsWith('http') &&
                link.target !== '_blank'
            ) {
                e.preventDefault(); // منع الانتقال المفاجئ المباشر

                // تطبيق حركة الخروج السلسة
                document.body.classList.remove('page-loaded');
                document.body.classList.add('page-exiting');

                // الانتظار حتى تنتهي حركة CSS ثم الانتقال للصفحة المطلوبة
                setTimeout(() => {
                    window.location.href = targetUrl;
                }, 350); // زمن يتوافق مع مدة الـ CSS transition
            }
        });
    });
});