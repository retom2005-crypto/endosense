document.addEventListener("DOMContentLoaded", function () {
    const faqContainer = document.getElementById("faq-container");

    if (!faqContainer) return;

    const faqs = [
        {
            q: "١- ما هي بطانة الرحم المهاجرة وما الأعراض التي قد ترتبط بها؟",
            a: "هي حالة تنمو فيها أنسجة شبيها ببطانة الرحم خارج الرحم. وتشمل الأعراض: ألم الحوض المزمن، الألم الشديد أثناء الدورة، الألم أثناء العلاقة الزوجية، وأعراض مرتبطة بالأمعاء أو المثانة."
        },
        {
            q: "٢- هل ألم الدورة الشديد طبيعي؟",
            a: "لا، الألم الشديد الذي يعيق الأنشطة اليومية ويستدعي المسكنات القوية ليس أمرًا طبيعيًا ويتطلب استشارة طبيبة مختصة للتقييم."
        },
        {
            q: "٣- هل بطانة الرحم المهاجرة تؤثر في الخصوبة؟",
            a: "قد تؤثر على الخصوبة عند بعض النساء، لكن الإصابة بها لا تعني مطلقًا استحالة الحمل وهناك خيارات مساعدة عديدة."
        },
        {
            q: "٤- كيف يتم تشخيصها؟",
            a: "يتم التشخيص بناءً على مراجعة الأعراض والتاريخ الطبي، الفحص السريري، السونار الدقيق أو الرنين المغناطيسي، أو المنظار البطني إذا استدعت الحاجة."
        },
        {
            q: "٥- هل يوجد علاج لبطانة الرحم المهاجرة؟",
            a: "توجد خطط علاجية متنوعة لإدارة الأعراض والسيطرة عليها تشمل العلاجات الهرمونية، المسكنات الطبية، والتدخل الجراحي حسب حالة كل امرأة."
        },
        {
            q: "٦- متى يجب مراجعة الطبيبة؟",
            a: "يُنصح بمراجعة الطبيبة عند الشعور بألم حوضي غير مفسر، أو عندما يعيق ألم الدورة أسلوب حياتكِ، أو عند وجود صعوبة في الحمل."
        }
    ];

    faqs.forEach((faq, idx) => {
        const item = document.createElement("div");
        item.style.cssText = "background: white; border-radius: 14px; margin-bottom: 12px; border: 1px solid #F3E8FF; overflow: hidden;";
        
        item.innerHTML = `
            <button style="width: 100%; text-align: right; padding: 1.2rem; background: none; border: none; font-size: 1.05rem; font-weight: 700; color: var(--text-color); display: flex; justify-content: space-between; align-items: center; cursor: pointer;">
                <span>${faq.q}</span>
                <i class="fa-solid fa-chevron-down" style="color: var(--primary); transition: transform 0.3s ease;"></i>
            </button>
            <div style="max-height: 0; overflow: hidden; transition: max-height 0.3s ease; background: #FAF5FF; padding: 0 1.2rem;">
                <p style="padding: 1rem 0; color: var(--text-muted); line-height: 1.7; font-size: 0.95rem; margin: 0;">${faq.a}</p>
            </div>
        `;

        const btn = item.querySelector("button");
        const content = item.querySelector("div");
        const icon = item.querySelector("i");

        btn.onclick = () => {
            const isOpen = content.style.maxHeight !== "0px" && content.style.maxHeight !== "";
            content.style.maxHeight = isOpen ? "0px" : content.scrollHeight + "px";
            icon.style.transform = isOpen ? "rotate(0deg)" : "rotate(180deg)";
        };

        faqContainer.appendChild(item);
    });
});