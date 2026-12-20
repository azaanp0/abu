/**
 * مساعد أبو خالد الذكي - ردود محلية فورية ودعم فني متكامل
 * Abu Fahad Offline Smart IPTV Assistant
 */

const ABU_FAHAD_AI = {
    faqKnowledge: [
        {
            keywords: ['مباريات', 'كورة', 'رياضة', 'دوري', 'بين سبورت', 'beout', 'أبطال'],
            response: "⚽ لمتابعة المباريات الرياضية بأعلى ثبات وبدون أي تقطيع أثناء الضغط، نوصي بشدة بسيرفر <strong>فالكون (Falcon IPTV)</strong> وسيرفر <strong>هولك (Hulk IPTV)</strong>، حيث يتميزان بمصادر بث متعددة وجودة 4K / FHD حقيقية مع ثوانٍ معدودة من التأخير فقط!"
        },
        {
            keywords: ['شاشة', 'سامسونج', 'lg', 'شاشات', 'smart tv', 'تلفزيون'],
            response: "📺 لتشغيل الاشتراك على شاشات سامسونج أو LG الذكية، يمكنك تحميل أحد التطبيقات التالية من متجر الشاشة:<br>• <strong>IPTV Smarters Pro</strong><br>• <strong>IBO Player</strong><br>• <strong>BOB Player</strong><br>وبعدها يمكنك إدخال بيانات الاشتراك أو التواصل معنا عبر الواتساب لتفعيلها فوراً!"
        },
        {
            keywords: ['ايفون', 'ابل', 'آيفون', 'ايباد', 'ios', 'apple'],
            response: "🍏 لأجهزة الآيفون والآيباد و Apple TV، ننصح بتحميل تطبيق <strong>Smarters Player Lite</strong> أو <strong>247 IPTV Player</strong> من App Store. التفعيل يتم بثوانٍ بمجرد إدخال اليوزر والباسورد المرسل إليك!"
        },
        {
            keywords: ['شاومي', 'اندرويد', 'رسيفر', 'تي في بوكس', 'tv box', 'xiaomi'],
            response: "⚡ لأجهزة الشاومي و TV Box والأندرويد، يمكنك تحميل تطبيقنا المباشر عبر تطبيق <strong>Downloader</strong> بكتابة كود التنزيل المخصص للسيرفر، أو عبر متجر Google Play مباشرة!"
        },
        {
            keywords: ['افضل', 'أفضل', 'مقارنة', 'فرق', 'ايش احسن'],
            response: "🌟 إليك تصنيف سريع لأفضل السيرفرات:<br>1. <strong>سيرفر فالكون:</strong> الأقوى والأكثر شعبية وثباتاً للرياضة والأفلام.<br>2. <strong>سيرفر هولك:</strong> جودة 4K فائقة ومكتبة أفلام ومسلسلات عملاقة تتحدث يومياً.<br>3. <strong>سيرفر نيو:</strong> خيار اقتصادي وممتاز لمتابعة القنوات التلفزيونية والمسلسلات.<br>4. <strong>سيرفر فولتشر ويلاشوت:</strong> اشتراكات تبدأ من 35 ريال فقط!"
        },
        {
            keywords: ['سعر', 'اسعار', 'بكم', 'تكلفة', 'عروض'],
            response: "💰 تبدأ أسعار الاشتراكات في متجر أبو خالد من <strong>35 ريال</strong> للشهر، والاشتراكات السنوية تبدأ من <strong>100 ريال</strong> وحتى 250 ريال لأعلى الباقات VIP. يمكنك مراجعة قسم الاشتراكات لاختيار الأنسب لك!"
        },
        {
            keywords: ['تفعيل', 'كود', 'متى يوصل', 'طريقة'],
            response: "⚡ التفعيل فوري ومباشر! بمجرد إتمام الطلب يتم إرسال بيانات الاشتراك (اسم المستخدم، كلمة المرور، ورابط السيرفر) إليك مباشرة عبر الواتساب مع شرح فيديو خطوة بخطوة."
        }
    ],

    defaultResponse: "مرحباً بك في متجر أبو خالد! يسعدني مساعدتك في اختيار أفضل اشتراك IPTV يناسب جهازك واحتياجاتك. كما يمكنك دائماً التحدث مباشرة مع فريق الدعم الفني عبر الواتساب على الرقم <strong>+966547189721</strong>."
};

function toggleEzzAiChat() {
    const win = document.getElementById('ezzAiChatWindow');
    if (!win) return;
    const isOpen = win.classList.contains('open');
    if (isOpen) {
        win.classList.remove('open');
        win.setAttribute('aria-hidden', 'true');
    } else {
        win.classList.add('open');
        win.setAttribute('aria-hidden', 'false');
        const inp = document.getElementById('ezzAiInput');
        if (inp) inp.focus();
        initAiAssistantWelcome();
    }
}

function initAiAssistantWelcome() {
    const list = document.getElementById('ezzAiMsgList');
    if (!list || list.children.length > 0) return;

    appendAiMsg('bot', `
        مرحباً بك في <strong>متجر أبو خالد</strong> 👋<br>
        أنا مساعدك الذكي، كيف أستطيع خدمتك اليوم؟
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:10px;">
            <button type="button" onclick="askAiChip('ما هو أفضل سيرفر للمباريات؟')" style="background:rgba(245,158,11,0.15); border:1px solid #F59E0B; color:var(--text); padding:4px 10px; border-radius:15px; font-size:12px; cursor:pointer;">⚽ أفضل سيرفر للمباريات</button>
            <button type="button" onclick="askAiChip('كيف أفعل الاشتراك على الشاشة؟')" style="background:rgba(245,158,11,0.15); border:1px solid #F59E0B; color:var(--text); padding:4px 10px; border-radius:15px; font-size:12px; cursor:pointer;">📺 التفعيل على الشاشة</button>
            <button type="button" onclick="askAiChip('طريقة التفعيل على الآيفون')" style="background:rgba(245,158,11,0.15); border:1px solid #F59E0B; color:var(--text); padding:4px 10px; border-radius:15px; font-size:12px; cursor:pointer;">🍏 أجهزة الآيفون والآبل</button>
            <button type="button" onclick="askAiChip('ما هي أرخص الاشتراكات؟')" style="background:rgba(245,158,11,0.15); border:1px solid #F59E0B; color:var(--text); padding:4px 10px; border-radius:15px; font-size:12px; cursor:pointer;">💰 الباقات والأسعار</button>
        </div>
    `);
}

function askAiChip(text) {
    const inp = document.getElementById('ezzAiInput');
    if (inp) {
        inp.value = text;
        handleAiChatSubmit();
    }
}

function appendAiMsg(sender, htmlContent) {
    const list = document.getElementById('ezzAiMsgList');
    if (!list) return;

    const msgEl = document.createElement('div');
    msgEl.className = 'ai-msg-bubble ' + (sender === 'user' ? 'user-msg' : 'bot-msg');
    msgEl.style.cssText = sender === 'user'
        ? "background:#7B1E1E; color:#FFFFFF; padding:10px 14px; border-radius:14px 14px 2px 14px; margin-bottom:10px; max-width:85%; align-self:flex-start; text-align:right; font-size:13px; line-height:1.5;"
        : "background:rgba(255,255,255,0.06); color:var(--text); border:1px solid var(--border); padding:10px 14px; border-radius:14px 14px 14px 2px; margin-bottom:10px; max-width:88%; align-self:flex-end; text-align:right; font-size:13px; line-height:1.5;";

    msgEl.innerHTML = htmlContent;
    list.appendChild(msgEl);
    list.scrollTop = list.scrollHeight;
}

function handleAiChatSubmit() {
    const inp = document.getElementById('ezzAiInput');
    if (!inp) return;
    const text = inp.value.trim();
    if (!text) return;

    appendAiMsg('user', text);
    inp.value = '';

    const lower = text.toLowerCase();
    let reply = null;

    for (const item of ABU_FAHAD_AI.faqKnowledge) {
        if (item.keywords.some(k => lower.includes(k))) {
            reply = item.response;
            break;
        }
    }

    if (!reply) {
        reply = ABU_FAHAD_AI.defaultResponse;
    }

    // Add WhatsApp direct button
    reply += `
        <div style="margin-top:10px; text-align:center;">
            <a href="https://wa.me/966547189721?text=${encodeURIComponent('مرحباً متجر أبو خالد 👋 أود الاستفسار عن: ' + text)}" target="_blank" style="display:inline-flex; align-items:center; gap:6px; background:#25D366; color:#FFFFFF; text-decoration:none; padding:6px 14px; border-radius:20px; font-size:12px; font-weight:700;">
                <i class="fab fa-whatsapp"></i> تواصل مع خدمة العملاء
            </a>
        </div>
    `;

    setTimeout(() => {
        appendAiMsg('bot', reply);
    }, 350);
}

// Bind Enter key in chat input
document.addEventListener('DOMContentLoaded', function() {
    const inp = document.getElementById('ezzAiInput');
    if (inp) {
        inp.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleAiChatSubmit();
            }
        });
    }
});
