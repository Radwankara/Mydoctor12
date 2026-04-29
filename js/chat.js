// Chat Bot - تشخيص AI احترافي + Voice AR كامل
let recognition = null;
let isListening = false;

const symptomsDB = {
    'حمى': { diagnosis: 'إنفلونزا/عدوى', specialty: 'باطنة', doctor: 'د. أحمد محمود 01021234567', urgency: 'متوسطة', treatment: 'باراسيتامول + سوائل', probability: 85 },
    'سعال': { diagnosis: 'التهاب صدري', specialty: 'صدرية', doctor: 'د. سلمى رضوان 01222113344', urgency: 'متوسطة', treatment: 'عسل + بخار', probability: 78 },
    'صداع': { diagnosis: 'نصفي/توتر', specialty: 'أعصاب', doctor: 'د. محمد السيد 01011112222', urgency: 'خفيفة', treatment: 'راحة + كافيين', probability: 82 },
    'ألم بطن': { diagnosis: 'قرحة معدة', specialty: 'باطنة', doctor: 'د. أحمد محمود 01021234567', urgency: 'عالية', treatment: 'مضادات حموضة', probability: 88 },
    'دوخة': { diagnosis: 'فقر دم', specialty: 'باطنة', doctor: 'د. أحمد محمود 01021234567', urgency: 'متوسطة', treatment: 'ماء + ملح', probability: 80 },
    'حكة': { diagnosis: 'حساسية جلد', specialty: 'جلدية', doctor: 'د. ليلى فوزي 01234567890', urgency: 'خفيفة', treatment: 'كريم هيدروكورتيزون', probability: 90 },
    'إسهال': { diagnosis: 'تسمم غذائي', specialty: 'باطنة', doctor: 'د. أحمد محمود 01021234567', urgency: 'متوسطة', treatment: 'ORS + راحة', probability: 92 },
    'تورم': { diagnosis: 'التهاب مفاصل', specialty: 'روماتيزم', doctor: 'د. سميرة طه 01666778899', urgency: 'متوسطة', treatment: 'ثلج + مضاد التهاب', probability: 75 },
    'غثيان': { diagnosis: 'معدي', specialty: 'نساء', doctor: 'د. هبة محمود 01333445566', urgency: 'خفيفة', treatment: 'زنجبيل', probability: 85 },
    'تنميل': { diagnosis: 'سكري', specialty: 'غدد صماء', doctor: 'د. خالد عبدالله 01444556677', urgency: 'عالية', treatment: 'فحص سكر', probability: 89 },
    'ضيق تنفس': { diagnosis: 'طوارئ', specialty: 'طوارئ', doctor: 'د. عمر خالد 01111002233', urgency: 'طوارئ', treatment: '911 فوراً', probability: 95 },
    'ألم صدر': { diagnosis: 'قلبي', specialty: 'قلب', doctor: 'د. أحمد محمود 01021234567', urgency: 'طوارئ', treatment: 'طوارئ', probability: 97 },
    'قيء': { diagnosis: 'معدي', specialty: 'باطنة', doctor: 'د. أحمد محمود', urgency: 'متوسطة', treatment: 'سوائل', probability: 85 },
    'إرهاق': { diagnosis: 'فقر دم', specialty: 'باطنة', doctor: 'د. أحمد محمود', urgency: 'خفيفة', treatment: 'نوم + دم', probability: 78 },
    'ألم ظهر': { diagnosis: 'عضلي', specialty: 'عظام', doctor: 'د. علي حسن 01123456789', urgency: 'متوسطة', treatment: 'مسكنات', probability: 82 },
    'حرقان بول': { diagnosis: 'التهاب مسالك', specialty: 'مسالك بولية', doctor: 'د. سامح رجب 01333334444', urgency: 'عالية', treatment: 'ماء + مضاد حيوي', probability: 93 },
    'نزيف': { diagnosis: 'معدة/كلى/نساء', specialty: 'طوارئ', doctor: 'د. عمر خالد 01111002233', urgency: 'طوارئ', treatment: 'طوارئ فورية', probability: 98 },
    'فقدان شهية': { diagnosis: 'معدة/كبد/سكري', specialty: 'باطنة', doctor: 'د. أحمد محمود 01021234567', urgency: 'متوسطة', treatment: 'فحوصات', probability: 79 },
    'عطش': { diagnosis: 'سكري/كلى', specialty: 'غدد صماء', doctor: 'د. خالد عبدالله 01444556677', urgency: 'عالية', treatment: 'فحص سكر', probability: 91 },
    'ألم أسنان': { diagnosis: 'التهاب', specialty: 'أسنان', doctor: 'د. فاطمة أحمد 01111223344', urgency: 'متوسطة', treatment: 'مضاد التهاب', probability: 95 },
    'رعشة': { diagnosis: 'غدة درقية/سكري', specialty: 'غدد صماء', doctor: 'د. خالد عبدالله 01444556677', urgency: 'متوسطة', treatment: 'فحص دم', probability: 84 },
    'بثور': { diagnosis: 'فيروسي/حساسية', specialty: 'جلدية', doctor: 'د. ليلى فوزي 01234567890', urgency: 'خفيفة', treatment: 'كريم مضاد فيروسات', probability: 87 },
    'إمساك': { diagnosis: 'معدة/غدة', specialty: 'باطنة', doctor: 'د. أحمد محمود 01021234567', urgency: 'خفيفة', treatment: 'ألياف + ماء', probability: 89 },
    'سيلان أنف': { diagnosis: 'تحسس/فيروس', specialty: 'أنف أذن حنجرة', doctor: 'د. طارق جلال 01555446677', urgency: 'خفيفة', treatment: 'رذاذ ملح', probability: 88 },
    'حساسية': { diagnosis: 'جهاز مناعي', specialty: 'جلدية', doctor: 'د. ليلى فوزي 01234567890', urgency: 'خفيفة', treatment: 'أنتيهيستامين', probability: 92 },
    // أعراض إضافية جديدة "ضيف اعراض اكتر"
    'سيلان أنف': { diagnosis: 'تحسس/زكام', specialty: 'أنف وحنجرة', doctor: 'د. طارق جلال 01555446677', urgency: 'خفيفة', treatment: 'رذاذ ملح + راحة', probability: 88 },
    'ألم أذن': { diagnosis: 'التهاب أذن', specialty: 'أذن وحنجرة', doctor: 'د. طارق جلال 01555446677', urgency: 'متوسطة', treatment: 'قطرات + مسكن', probability: 90 },
    'طفح جلدي': { diagnosis: 'حساسية/فيروس', specialty: 'جلدية', doctor: 'د. ليلى فوزي 01234567890', urgency: 'خفيفة', treatment: 'كريم + أنتيهيستامين', probability: 87 },
    'ألم مفاصل': { diagnosis: 'التهاب مفاصل', specialty: 'روماتيزم', doctor: 'د. سميرة طه 01666778899', urgency: 'متوسطة', treatment: 'مضاد التهاب + راحة', probability: 82 },
    'فقدان وزن': { diagnosis: 'غدد/معدة', specialty: 'غدد صماء', doctor: 'د. خالد عبدالله 01444556677', urgency: 'متوسطة', treatment: 'فحوصات دم', probability: 78 },
    'زيادة وزن': { diagnosis: 'غدد/تغذية', specialty: 'تغذية', doctor: 'د. أيمن صالح 01888990011', urgency: 'خفيفة', treatment: 'نظام غذائي', probability: 80 },
    'ألم عيون': { diagnosis: 'التهاب قزحية', specialty: 'عيون', doctor: 'د. لمياء زكي 01444335566', urgency: 'متوسطة', treatment: 'قطرات + راحة', probability: 85 },
    'صعوبة بلع': { diagnosis: 'التهاب لوزتين', specialty: 'أنف وحنجرة', doctor: 'د. طارق جلال 01555446677', urgency: 'متوسطة', treatment: 'غرغرة ملح', probability: 88 },
    'ألم كلى': { diagnosis: 'حصوات كلى', specialty: 'كلى', doctor: 'د. رنا عيسى 01555667788', urgency: 'عالية', treatment: 'ماء 3L + فحص', probability: 90 },
    'اضطراب نوم': { diagnosis: 'قلق/اكتئاب', specialty: 'نفسي', doctor: 'د. نورا سالم 01222334455', urgency: 'خفيفة', treatment: 'روتين نوم', probability: 82 },
    'شعر أبيض': { diagnosis: 'توتر/غدة درقية', specialty: 'غدد صماء', doctor: 'د. خالد عبدالله 01444556677', urgency: 'خفيفة', treatment: 'فحص هرمونات', probability: 75 },
    'تكسر أظافر': { diagnosis: 'نقص فيتامين', specialty: 'تغذية', doctor: 'د. أيمن صالح 01888990011', urgency: 'خفيفة', treatment: 'بيوتين + كالسيوم', probability: 85 },
    'جفاف بشرة': { diagnosis: 'جفاف/حساسية', specialty: 'جلدية', doctor: 'د. ليلى فوزي 01234567890', urgency: 'خفيفة', treatment: 'مرطب + ماء', probability: 90 },
    'ألم ركبة': { diagnosis: 'التهاب ركبة', specialty: 'عظام', doctor: 'د. علي حسن 01123456789', urgency: 'متوسطة', treatment: 'ثلج + دعامة', probability: 87 },
    'حساسية طعام': { diagnosis: 'حساسية غذائية', specialty: 'تغذية', doctor: 'د. أيمن صالح 01888990011', urgency: 'متوسطة', treatment: 'تجنب + أنتيهيستامين', probability: 92 }
};

function diagnose(text) {
    const lower = text.toLowerCase();
    let matches = [];
    
    for (let symptom in symptomsDB) {
        if (lower.includes(symptom)) {
            matches.push(symptom);
        }
    }
    
    if (matches.length === 0) {
        return { 
            response: `🔍 **تحليل AI لم يجد تطابق دقيق** 🧬\n\n💡 **اقتراحات شائعة:**\n• حمى + سعال = إنفلونزا\n• صداع + دوخة = ضغط\n• ألم بطن + إسهال = تسمم\n\n📝 كرر بتفاصيل أكثر!`,
            urgent: false 
        };
    }
    
    const topMatch = symptomsDB[matches[0]];
    const confidence = Math.min(matches.length * 20 + 60, 95);
    
    let response = `🤖 **تقرير تشخيص ذكي احترافي** 🩺\n\n`;
    response += `🔬 **الحالة المحتملة**: *${topMatch.diagnosis}*\n`;
    response += `📊 **دقة AI**: ${confidence}%\n`;
    response += `⚠️ **الإلحاح**: ${topMatch.urgency}\n`;
    response += `🩺 **التخصص**: ${topMatch.specialty}\n`;
    response += `💊 **العلاج المبدئي**: ${topMatch.treatment}\n\n`;
    
    if (matches.length > 1) {
        response += `🔗 **تطابق إضافي**: ${matches.slice(1,2)}\n`;
    }
    
    response += `\n👨‍⚕️ **الحجز المباشر**: ${topMatch.doctor}`;
    
    const urgent = topMatch.urgency.includes('طوارئ') || confidence > 85;
    
    return {
        response,
        doctor: topMatch.doctor,
        urgent,
        confidence
    };
}

function initChat() {
    if ('webkitSpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.lang = 'ar-SA';
        recognition.onresult = e => {
            const text = e.results[0][0].transcript;
            document.getElementById('user-msg').value = text;
            sendMessage();
        };
        recognition.onend = () => {
            isListening = false;
            updateVoiceBtn(false);
        };
    }
}

function toggleChat() {
    const win = document.getElementById('chat-window');
    win.style.display = win.style.display === 'flex' ? 'none' : 'flex';
    if (win.style.display === 'flex') initChat();
}

function sendMessage() {
    const input = document.getElementById('user-msg');
    const text = input.value.trim();
    if (!text) return;
    
    appendMessage(text, 'user');
    input.value = '';
    
    // Typing animation
    const typing = document.createElement('div');
    typing.className = 'msg bot';
    typing.innerHTML = '🤖 جاري التحليل الطبي الذكي...';
    document.getElementById('chat-messages').appendChild(typing);
    document.getElementById('chat-messages').scrollTop = document.getElementById('chat-messages').scrollHeight;
    
    setTimeout(() => {
        document.getElementById('chat-messages').removeChild(typing);
        const diagnosis = diagnose(text);
        appendMessage(diagnosis.response, 'bot');
        
        // Store user symptoms for pre-fill
        localStorage.setItem('ai_user_symptoms', text);
        
        const diagnosisData = {
            doctor: diagnosis.doctor,
            symptoms: text,
            urgency: diagnosis.urgent ? 'عاجلة' : 'عادية'
        };
        
        if (diagnosis.urgent || true) { // Always show booking option
            const btnMsg = document.createElement('div');
            btnMsg.className = 'msg bot';
            btnMsg.innerHTML = `<strong>${diagnosis.urgent ? '🚨 حالة عاجلة' : '📅 جاهز للحجز'}</strong><br>
            <button onclick="showBookingModal(${JSON.stringify(diagnosisData)})" class="book-btn" style="width:auto;margin-top:5px;padding:12px 20px;font-size:1rem;background:var(--primary-gradient);border:none;color:white;border-radius:10px;cursor:pointer;">📅 حجز فوري مع ${diagnosis.doctor.split(' ')[2] || 'الطبيب المناسب'}</button>
            <br><small style="color:#666;">سيتم ملء النموذج تلقائياً</small>`;
            document.getElementById('chat-messages').appendChild(btnMsg);
        }
        
        document.getElementById('chat-messages').scrollTop = document.getElementById('chat-messages').scrollHeight;
    }, 2000);
}

function appendMessage(text, sender) {
    const messages = document.getElementById('chat-messages');
    const msg = document.createElement('div');
    msg.className = `msg ${sender}`;
    msg.innerHTML = text;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
}

function updateVoiceBtn(listening) {
    const btn = document.querySelector('.voice-btn');
    btn.classList.toggle('listening', listening);
    btn.querySelector('i').textContent = listening ? '🔴' : '🎤';
}

function startVoice() {
    if (recognition && !isListening) {
        recognition.start();
        isListening = true;
        updateVoiceBtn(true);
    }
}

if (document.getElementById('chat-bubble')) {
    // Auto-open chat on ALL pages "شغل البوت شات في كل الصفحات"
    setTimeout(() => {
        const bubble = document.getElementById('chat-bubble');
        if (bubble) {
            bubble.style.animation = 'bounce 2s infinite';
            bubble.onclick(); // Open chat everywhere
        }
    }, 1500);
    
    document.getElementById('chat-bubble').onclick = toggleChat;
}
