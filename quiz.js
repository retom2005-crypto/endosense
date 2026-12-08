/* ==========================================================================
   EndoSense - Interactive & Professional Quiz Engine
   ========================================================================== */

const quizQuestions = [
    {
        q: "أي من الأعراض التالية قد يرتبط ببطانة الرحم المهاجرة؟",
        options: ["ألم شديد أثناء الدورة", "ألم الحوض", "صعوبة الحمل", "جميع ما سبق"],
        correct: 3,
        explanation: "صحيح! جميع هذه الأعراض قد ترتبط ببطانة الرحم المهاجرة وتستدعي التقييم."
    },
    {
        q: "أي عبارة صحيحة عن بطانة الرحم المهاجرة؟",
        options: ["تسبب ألم الدورة فقط", "تؤثر على الخصوبة فقط", "قد تؤثر في الحياة اليومية وجودة الحياة", "لا يمكن التحكم بأعراضها"],
        correct: 2,
        explanation: "ممتاز. المرض يتجاوز ألم الدورة وقد يمتد لتأثير مباشر على جودة الحياة والأعمال اليومية."
    },
    {
        q: "هل الألم الشديد الذي يؤثر في ممارسة الأنشطة اليومية يجب تجاهله؟",
        options: ["نعم", "لا"],
        correct: 1,
        explanation: "بالتأكيد لا. الألم المعوق للنشاط ليس أمراً طبيعياً على الإطلاق."
    },
    {
        q: "أي من التالي قد يرتبط ببطانة الرحم المهاجرة؟",
        options: ["ألم أثناء العلاقة الزوجية", "أعراض مرتبطة بالأمعاء", "ألم الحوض", "جميع ما سبق"],
        correct: 3,
        explanation: "إجابة صحيحة. الأنسجة الشبيهة ببطانة الرحم قد تنتشر في مناطق متعددة في الحوض."
    },
    {
        q: "هل يمكن الاعتماد على الأعراض وحدها لتشخيص بطانة الرحم المهاجرة؟",
        options: ["نعم", "لا"],
        correct: 1,
        explanation: "صحيح. الفحص السريري والتصوير المتقدم ضروريان لاستكمال التشخيص."
    },
    {
        q: "هل يوجد علاج واحد يناسب جميع المصابات ببطانة الرحم المهاجرة؟",
        options: ["نعم", "لا"],
        correct: 1,
        explanation: "رائع! خطط العلاج مخصصة فردياً بحسب الأعراض ورغبة المريضة بالإنجاب."
    },
    {
        q: "ماذا يُنصح به عند وجود أعراض شديدة أو مستمرة؟",
        options: ["تجاهلها", "الانتظار حتى تصبح غير محتملة", "مناقشتها مع مختصة صحية", "تشخيص الحالة ذاتيًا"],
        correct: 2,
        explanation: "صحيح. الاستشارة الطبية هي الخطوة الأساسية للوصول للعلاج المناسب."
    },
    {
        q: "هل الإصابة ببطانة الرحم المهاجرة تعني بالضرورة عدم القدرة على الحمل؟",
        options: ["نعم", "لا"],
        correct: 1,
        explanation: "بالفعل، الإصابة لا تعني حتمية العقم والعديد من النساء يحملن بفضل التقييم الصحي."
    }
];

let quizIndex = 0;
let quizScore = 0;

document.addEventListener('DOMContentLoaded', () => {
    renderQuizStep();
});

function renderQuizStep() {
    const quizApp = document.getElementById('quiz-app');
    if (!quizApp) return;

    if (quizIndex >= quizQuestions.length) {
        showQuizScoreCard();
        return;
    }

    const qData = quizQuestions[quizIndex];
    const progressPercent = Math.round(((quizIndex + 1) / quizQuestions.length) * 100);

    quizApp.innerHTML = `
        <div style="max-width: 650px; margin: 0 auto; background: white; padding: 2rem; border-radius: 20px; box-shadow: var(--shadow-md);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
                <span style="font-weight:800; color:var(--primary); font-size: 0.95rem;">السؤال ${quizIndex + 1} من ${quizQuestions.length}</span>
                <span style="font-size:0.85rem; font-weight:700; color:var(--accent);">${progressPercent}%</span>
            </div>
            
            <div style="width:100%; height:8px; background:#F3E8FF; border-radius:4px; margin-bottom: 2rem; overflow:hidden;">
                <div style="width:${progressPercent}%; height:100%; background:linear-gradient(90deg, var(--primary), var(--accent)); transition: width 0.4s ease;"></div>
            </div>

            <h3 style="font-size: 1.3rem; font-weight:800; margin-bottom: 1.8rem; color:var(--text-color); line-height:1.5;">${qData.q}</h3>

            <div style="display:flex; flex-direction:column; gap:12px;" id="options-box">
                ${qData.options.map((opt, i) => `
                    <button class="quiz-opt-btn" onclick="checkUserChoice(${i}, ${qData.correct})">
                        <span>${opt}</span>
                        <i class="fa-regular fa-circle" style="color:#D1D5DB;"></i>
                    </button>
                `).join('')}
            </div>

            <div id="feedback-box" style="display:none; margin-top: 1.5rem; padding: 1rem; border-radius: 12px; font-weight: 600;"></div>
        </div>
    `;
}

function checkUserChoice(selectedIdx, correctIdx) {
    const optionsBox = document.getElementById('options-box');
    const buttons = optionsBox.querySelectorAll('button');
    const feedbackBox = document.getElementById('feedback-box');
    const currentQ = quizQuestions[quizIndex];

    // Disable all options after clicking
    buttons.forEach(btn => btn.disabled = true);

    if (selectedIdx === correctIdx) {
        quizScore++;
        buttons[selectedIdx].style.background = '#DEF7EC';
        buttons[selectedIdx].style.borderColor = '#31C48D';
        buttons[selectedIdx].style.color = '#03543F';
        buttons[selectedIdx].querySelector('i').className = 'fa-solid fa-circle-check';
        buttons[selectedIdx].querySelector('i').style.color = '#31C48D';

        feedbackBox.style.display = 'block';
        feedbackBox.style.background = '#ECFDF5';
        feedbackBox.style.color = '#047857';
        feedbackBox.innerHTML = `✅ ${currentQ.explanation}`;
    } else {
        buttons[selectedIdx].style.background = '#FDE8E8';
        buttons[selectedIdx].style.borderColor = '#F05252';
        buttons[selectedIdx].style.color = '#9B1C1C';
        buttons[selectedIdx].querySelector('i').className = 'fa-solid fa-circle-xmark';
        buttons[selectedIdx].querySelector('i').style.color = '#F05252';

        buttons[correctIdx].style.background = '#DEF7EC';
        buttons[correctIdx].style.borderColor = '#31C48D';

        feedbackBox.style.display = 'block';
        feedbackBox.style.background = '#FEF2F2';
        feedbackBox.style.color = '#991B1B';
        feedbackBox.innerHTML = `❌ إجابة خاطئة. ${currentQ.explanation}`;
    }

    setTimeout(() => {
        quizIndex++;
        renderQuizStep();
    }, 1800);
}

function showQuizScoreCard() {
    const quizApp = document.getElementById('quiz-app');
    let badge = '', title = '', desc = '', showLearnBtn = false;

    if (quizScore >= 7) {
        badge = '🌟'; title = 'ممتاز!';
        desc = 'لديكِ معرفة جيدة ببطانة الرحم المهاجرة. استمري في التعلم وشاركي المعلومات الموثوقة مع من حولك.';
    } else if (quizScore >= 5) {
        badge = '💗'; title = 'أحسنتِ!';
        desc = 'لديكِ أساس جيد. استكشفي الموقع لمعرفة المزيد عن الأعراض والتشخيص والعلاج.';
    } else {
        badge = '🌱'; title = 'لنتعلم أكثر!';
        desc = 'بطانة الرحم المهاجرة قد يصعب التعرف عليها. استكشفي صفحة الشرح لمعرفة المزيد عن أعراضها وأهمية التقييم الطبي.';
        showLearnBtn = true; // تفعيل الزر للنتائج المُنخفضة
    }

    quizApp.innerHTML = `
        <div style="max-width: 600px; margin: 0 auto; background: white; padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-md); text-align: center;">
            <div style="font-size: 3rem; margin-bottom: 0.5rem;">${badge}</div>
            <h2 style="color: var(--primary); font-size: 2rem; margin-bottom: 0.5rem;">${title}</h2>
            <div style="font-size: 2.5rem; font-weight: 800; color: var(--accent); margin: 1rem 0;">
                ${quizScore} / ${quizQuestions.length}
            </div>
            <p style="font-size: 1.05rem; color: var(--text-color); margin-bottom: 2rem; line-height: 1.7;">${desc}</p>
            
            <div style="display: flex; flex-direction: column; gap: 10px; align-items: center;">
                ${showLearnBtn ? `
                    <a href="Explanation.html" class="btn btn-primary" style="text-decoration: none; display: inline-block;">
                        الانتقال لمعرفة المزيد عن المرض 🌱
                    </a>
                ` : ''}
                
                <button class="btn ${showLearnBtn ? 'btn-secondary' : 'btn-primary'}" onclick="restartQuizEngine()">
                    <i class="fa-solid fa-rotate-right" style="margin-left:8px;"></i> إعادة الاختبار
                </button>
            </div>
        </div>
    `;
}

    quizApp.innerHTML = `
        <div style="max-width: 600px; margin: 0 auto; background: white; padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-md); text-align: center;">
            <div style="font-size: 3rem; margin-bottom: 0.5rem;">${badge}</div>
            <h2 style="color: var(--primary); font-size: 2rem; margin-bottom: 0.5rem;">${title}</h2>
            <div style="font-size: 2.5rem; font-weight: 800; color: var(--accent); margin: 1rem 0;">
                ${quizScore} / ${quizQuestions.length}
            </div>
            <p style="font-size: 1.05rem; color: var(--text-color); margin-bottom: 2rem; line-height: 1.7;">${desc}</p>
            <button class="btn btn-primary" onclick="restartQuizEngine()">
                <i class="fa-solid fa-rotate-right" style="margin-left:8px;"></i> إعادة الاختبار
            </button>
        </div>
    `;


function restartQuizEngine() {
    quizIndex = 0;
    quizScore = 0;
    renderQuizStep();
}