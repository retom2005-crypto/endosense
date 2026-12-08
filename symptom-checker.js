/* ==========================================================================
   EndoSense - Symptom Checker Engine
   ========================================================================== */

const symptomQuestions = [
    {
        id: 1,
        question: "هل تعانين من ألم شديد أثناء الدورة الشهرية؟",
        options: ["نعم", "لا"]
    },
    {
        id: 2,
        question: "هل تؤثر ألم الدورة على حياتك اليومية، مثل الدراسة أو العمل أو ممارسة أنشطتك المعتادة؟",
        options: ["نعم", "لا"]
    },
    {
        id: 3,
        question: "هل تعانين من ألم في منطقة الحوض يستمر خارج فترة الدورة الشهرية؟",
        options: ["نعم", "لا"]
    },
    {
        id: 4,
        question: "هل تشعرين بألم أثناء العلاقة الزوجية؟",
        options: ["نعم", "لا", "أفضل عدم الإجابة"]
    },
    {
        id: 5,
        question: "هل تعانين من أعراض مرتبطة بالأمعاء، خاصة أثناء فترة الدورة؟",
        options: ["نعم", "لا"]
    },
    {
        id: 6,
        question: "هل واجهتِ صعوبة في حدوث الحمل؟",
        options: ["نعم", "لا", "لا ينطبق"]
    }
];

let currentSymptomStep = 0;
let yesAnswersCount = 0;

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('symptom-checker-container');
    if (!container) return;

    renderSymptomStep();
});

function renderSymptomStep() {
    const container = document.getElementById('symptom-checker-container');
    
    if (currentSymptomStep >= symptomQuestions.length) {
        showSymptomResult();
        return;
    }

    const q = symptomQuestions[currentSymptomStep];
    const progressPercent = Math.round(((currentSymptomStep + 1) / symptomQuestions.length) * 100);

    container.innerHTML = `
        <div style="max-width: 600px; margin: 0 auto;">
            <div style="display:flex; justify-size:space-between; align-items:center; margin-bottom: 8px;">
                <span style="font-weight:700; color:var(--primary);">السؤال ${currentSymptomStep + 1} من ${symptomQuestions.length}</span>
                <span style="font-size:0.85rem; color:var(--text-muted);">${progressPercent}%</span>
            </div>
            <div style="width:100%; height:8px; background:#E5E7EB; border-radius:4px; margin-bottom: 2rem; overflow:hidden;">
                <div style="width:${progressPercent}%; height:100%; background:var(--primary); transition: width 0.3s ease;"></div>
            </div>

            <h3 style="font-size: 1.25rem; font-weight:700; margin-bottom: 1.5rem; color:var(--text-color);">${q.question}</h3>
            
            <div style="display:flex; flex-direction:column; gap:12px;">
                ${q.options.map(opt => `
                    <button class="btn" onclick="handleSymptomChoice('${opt}')" 
                        style="background: #F9FAFB; border: 2px solid #E5E7EB; color: var(--text-color); text-align: right; justify-content: flex-start; width: 100%; font-size:1rem; padding: 14px 20px;">
                        <i class="fa-regular fa-circle" style="margin-left: 10px; color: var(--primary);"></i> ${opt}
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}

function handleSymptomChoice(selectedOption) {
    if (selectedOption === "نعم") {
        yesAnswersCount++;
    }
    currentSymptomStep++;
    renderSymptomStep();
}

function showSymptomResult() {
    const container = document.getElementById('symptom-checker-container');
    
    let resultHTML = '';

    if (yesAnswersCount >= 2) {
        resultHTML = `
            <div style="background: #FAF5FF; border: 2px solid var(--primary); border-radius:16px; padding: 2rem; text-align:center;">
                <div style="font-size: 2.5rem; margin-bottom: 1rem;">💗</div>
                <h2 style="color: var(--primary-hover); margin-bottom: 1rem;">ماذا تعني إجاباتك؟</h2>
                <p style="font-size: 1.05rem; color: var(--text-color); margin-bottom: 1.5rem; line-height: 1.8;">
                    ذكرتِ عدة أعراض قد ترتبط ببطانة الرحم المهاجرة.<br>
                    إذا كانت هذه الأعراض شديدة أو مستمرة أو تؤثر في حياتك اليومية، فقد يكون من المفيد مناقشتها مع طبيبة أو مختصة صحية لإجراء التقييم المناسب.
                </p>
                <a href="symptoms.html" class="btn btn-primary" style="margin-bottom: 1.5rem;">تعرّفي على الأعراض بالتفصيل <i class="fa-solid fa-arrow-left"></i></a>
            </div>
        `;
    } else {
        resultHTML = `
            <div style="background: #F9FAFB; border: 2px solid #E5E7EB; border-radius:16px; padding: 2rem; text-align:center;">
                <div style="font-size: 2.5rem; margin-bottom: 1rem;">🌸</div>
                <h2 style="color: var(--text-color); margin-bottom: 1rem;">ماذا تعني إجاباتك؟</h2>
                <p style="font-size: 1.05rem; color: var(--text-muted); margin-bottom: 1.5rem; line-height: 1.8;">
                    لم تذكري عددًا كبيرًا من الأعراض المرتبطة ببطانة الرحم المهاجرة.<br>
                    ومع ذلك، لا يمكن لهذه الأداة تأكيد أو استبعاد الإصابة، وإذا كان لديكِ ألم مستمر أو أعراض تثير قلقك، فمن الأفضل مناقشتها مع مختصة صحية.
                </p>
                <a href="symptoms.html" class="btn btn-secondary" style="margin-bottom: 1.5rem;">تعرّفي على الأعراض بالتفصيل</a>
            </div>
        `;
    }

    // Notice Disclaimer
    resultHTML += `
        <div style="margin-top: 1.5rem; background: #FEF2F2; border-right: 4px solid #EF4444; border-radius: 8px; padding: 1rem; color: #991B1B; font-size: 0.9rem;">
            <strong>⚠️ تنبيه:</strong> هذه الأداة للتوعية فقط ولا تستخدم لتشخيص بطانة الرحم المهاجرة.
        </div>
    `;

    container.innerHTML = resultHTML;
}