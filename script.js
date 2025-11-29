// دالة التحكم في إظهار وإخفاء حقول الإدخال بناءً على الإطار المختار
function toggleFields() {
    const selectedRadio = document.querySelector('.framework-selector-buttons input[name="framework"]:checked');
    const selectedFramework = selectedRadio ? selectedRadio.value : '';

    document.getElementById('frameworkValueHolder').value = selectedFramework;

    const allFields = document.querySelectorAll('#promptForm .form-group');
    allFields.forEach(field => {
        field.classList.remove('visible-field');
        field.classList.add('hidden-field');
    });

    if (selectedFramework) {
        // إظهار الحقول التي تحتوي على الإطار المختار في خاصية data-frameworks
        const fieldsToShow = document.querySelectorAll(`[data-frameworks*="${selectedFramework}"]`);
        fieldsToShow.forEach(field => {
            field.classList.remove('hidden-field');
            field.classList.add('visible-field');
        });
    }
}

// دالة توليد الأمر الاحترافي
function generatePrompt() {
    const framework = document.getElementById('frameworkValueHolder').value; 
    let promptText = "";
    
    if (!framework) {
        alert("الرجاء اختيار منهجية بناء الأمر أولاً لبدء التوليد.");
        return;
    }

    const addField = (id, fullLabel) => {
        const value = document.getElementById(id).value.trim();
        if (value) {
            // إضافة مسافة سطرين قبل كل حقل جديد لتنظيم الأمر
            promptText += `\n\n--- ${fullLabel} ---\n${value}`; 
        }
    };

    let frameworkTitle = "";
    if (framework === 'Analysis') {
        frameworkTitle = "مهمة تحليل البيانات والمعلومات";
        promptText += `**[الإطار المختار: تحليل البيانات والمعلومات]**\n\n${frameworkTitle}`;
        addField('instructions', 'التوجيهات المحددة والمهمة');
        addField('context', 'السياق والخلفية');
        addField('inputData', 'البيانات المدخلة');
        addField('outputFormat', 'التنسيق النهائي المطلوب');
    } else if (framework === 'Agent') {
        frameworkTitle = "مهمة تحديد دور الخبير والوكيل";
        promptText += `**[الإطار المختار: تحديد دور الخبير والوكيل]**\n\n${frameworkTitle}`;
        addField('role', 'الدور والصفة المحددة');
        addField('instructions', 'التوجيهات المحددة والمهمة');
        addField('context', 'السياق والخلفية');
        addField('examples', 'أمثلة للتحفيز القليل (Few-Shot Examples)');
        addField('constraints', 'القيود والشروط الإلزامية');
        addField('outputFormat', 'التنسيق النهائي المطلوب');
    } else if (framework === 'Content') {
        frameworkTitle = "مهمة توليد المحتوى المطلوب";
        promptText += `**[الإطار المختار: توليد المحتوى المطلوب]**\n\n${frameworkTitle}`;
        addField('message', 'الفكرة الجوهرية للرسالة');
        addField('intention', 'الهدف من المحتوى');
        addField('context', 'السياق والخلفية');
        addField('rhythmStyle', 'النبرة والأسلوب');
        addField('outputFormat', 'التنسيق النهائي المطلوب');
    } else if (framework === 'Marketing') {
        frameworkTitle = "مهمة الحملات التسويقية والترويجية";
        promptText += `**[الإطار المختار: الحملات التسويقية والترويجية]**\n\n${frameworkTitle}`;
        addField('offer', 'المنتج أو الخدمة المُقدمة');
        addField('targetAudience', 'الجمهور المستهدف');
        addField('styleMarketing', 'الأسلوب التسويقي والنبرة العامة');
        addField('context', 'السياق والخلفية');
        addField('desiredResult', 'النتيجة المرجوة من الحملة');
        addField('constraints', 'القيود والشروط الإلزامية');
        addField('outputFormat', 'التنسيق النهائي المطلوب');
    }
    
    // إزالة الفواصل الأولية وغير المرغوب فيها
    promptText = promptText.trim().replace(/\n\n\n/g, '\n\n');

    document.getElementById('generatedPrompt').value = promptText.trim();
}

// ----------------------------------------
// وظائف التحكم (Copy, Clear, Export, Print)
// ----------------------------------------

function copyPrompt() {
    const promptArea = document.getElementById('generatedPrompt');
    if (promptArea.value.trim() === "") {
        alert("لا يوجد أمر لنسخه.");
        return;
    }
    // استخدام API الحديث للنسخ (يفضل)
    navigator.clipboard.writeText(promptArea.value).then(() => {
        alert("تم نسخ الأمر الاحترافي بنجاح إلى الحافظة!");
    }).catch(err => {
        // في حال فشل API
        promptArea.select(); 
        document.execCommand('copy'); 
        alert("تم نسخ الأمر الاحترافي بنجاح!");
    });
}

function clearForm() {
    if (confirm("هل أنت متأكد من مسح جميع المدخلات والمخرجات؟")) {
        document.getElementById('promptForm').reset();
        document.getElementById('generatedPrompt').value = "";
        
        // مسح اختيار الـ Radio Button وإعادة تعيين الحقول
        const radioButtons = document.querySelectorAll('.framework-selector-buttons input[name="framework"]');
        radioButtons.forEach(radio => radio.checked = false);
        document.getElementById('frameworkValueHolder').value = "";

        toggleFields(); 
    }
}

function exportPrompt() {
    const promptText = document.getElementById('generatedPrompt').value;
    if (promptText.trim() === "") {
        alert("لا يوجد أمر لتصديره.");
        return;
    }
    const blob = new Blob([promptText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AI_Prompt_Export.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function printPrompt() {
    const promptText = document.getElementById('generatedPrompt').value;
    if (promptText.trim() === "") {
        alert("لا يوجد أمر لطباعته.");
        return;
    }
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<html><head><title>طباعة الأمر</title>');
    printWindow.document.write('</head><body dir="rtl" style="font-family: Cairo, Arial, sans-serif; padding: 20px;">');
    // استخدام <pre> للحفاظ على تنسيق الأسطر
    printWindow.document.write('<h2>الأمر الاحترافي المُجهز</h2>');
    printWindow.document.write('<pre style="white-space: pre-wrap; word-wrap: break-word; font-size: 16px;">' + promptText + '</pre>');
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
}

// ----------------------------------------
// وظائف الإحصائيات والتفاعل الجديدة
// ----------------------------------------

// وظيفة عداد الزوار (محاكاة باستخدام التخزين المحلي)
function initVisitorCounter() {
    const key = 'promptGenerator_visitors_count';
    const visitedKey = 'promptGenerator_visited_session';
    
    // تحقق مما إذا كان المستخدم قد زار الصفحة بالفعل في هذه الجلسة
    if (sessionStorage.getItem(visitedKey) !== 'true') {
        let count = parseInt(localStorage.getItem(key) || 0) + 1;
        localStorage.setItem(key, count);
        sessionStorage.setItem(visitedKey, 'true'); // علامة الجلسة
        document.getElementById('visitorCount').textContent = count.toLocaleString('ar-EG');
    } else {
        // إذا زار بالفعل في هذه الجلسة، فقط اعرض القيمة المخزنة
        let count = parseInt(localStorage.getItem(key) || 0);
        document.getElementById('visitorCount').textContent = count.toLocaleString('ar-EG');
    }
}

// وظيفة زر الإعجاب (محاكاة باستخدام التخزين المحلي)
function initLikeCounter() {
    const key = 'promptGenerator_likes_count';
    const hasLikedKey = 'promptGenerator_user_liked';
    
    let currentLikes = parseInt(localStorage.getItem(key) || 0);
    document.getElementById('likeCount').textContent = currentLikes.toLocaleString('ar-EG');
    
    // تعديل مظهر الزر إذا كان المستخدم قد أعجب به مسبقاً
    const likeButton = document.querySelector('.like-btn');
    if (localStorage.getItem(hasLikedKey) === 'true') {
        likeButton.disabled = true;
        likeButton.textContent = `❤️ تم الإعجاب`;
    }
}

function handleLike() {
    const key = 'promptGenerator_likes_count';
    const hasLikedKey = 'promptGenerator_user_liked';
    const likeButton = document.querySelector('.like-btn');
    
    if (localStorage.getItem(hasLikedKey) !== 'true') {
        let currentLikes = parseInt(localStorage.getItem(key) || 0) + 1;
        localStorage.setItem(key, currentLikes);
        localStorage.setItem(hasLikedKey, 'true');
        
        document.getElementById('likeCount').textContent = currentLikes.toLocaleString('ar-EG');
        likeButton.disabled = true;
        likeButton.textContent = `❤️ تم الإعجاب`;
        alert("شكراً لك! لقد سجلنا إعجابك.");
    }
}

// وظيفة مشاركة الأداة (بشكل عام، ليس الأمر المُولد)
function shareApp() {
    // يستخدم عنوان URL الحالي للصفحة (يجب أن يعمل على GitHub Pages أو خادم محلي)
    const shareUrl = window.location.href; 
    
    if (navigator.share) {
        navigator.share({
            title: 'مولد الأوامر الاحترافي للذكاء الاصطناعي (مُنظَّم)',
            text: 'أداة ممتازة لبناء أوامر الذكاء الاصطناعي الاحترافية باستخدام أطر عمل منظمة مع التزام أخلاقي.',
            url: shareUrl,
        }).catch(error => console.log('فشلت مشاركة التطبيق', error));
    } else {
        // بديل: نسخ الرابط
        navigator.clipboard.writeText(shareUrl).then(() => {
            alert(`تم نسخ رابط الأداة بنجاح إلى الحافظة:\n${shareUrl}`);
        }).catch(err => {
            alert("فشل في نسخ الرابط.");
        });
    }
}


// تنفيذ دالة toggleFields وعداد الزوار عند تحميل الصفحة لضبط الحالة الأولية
window.onload = function() {
    toggleFields();
    initVisitorCounter();
    initLikeCounter();
};