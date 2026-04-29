// App.js - Main Functions
// Navigation, Toast, Booking, etc.

function showToast(msg, type = 'success') {
    const toast = document.createElement('div');
    toast.innerText = msg;
    toast.className = 'animate__animated animate__fadeInUp';
    toast.style.cssText = `
        position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
        padding: 12px 30px; border-radius: 50px; color: white; z-index: 9999;
        font-family: 'Cairo'; box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        background: ${type === 'success' ? '#2ecc71' : '#e74c3c'};
    `;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.className = 'animate__animated animate__fadeOutDown';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// Emergency Section - "اضيق قسم للطوارئ"
function getEmergency() {
    const emergencyHospitals = [
        {name: 'مستشفى السلام الدولي', address: 'القاهرة - ميدان التحرير', phone: '01000001111', lat: 30.0444, lng: 31.2357},
        {name: 'مستشفى دار الشفاء', address: 'الجيزة - المهندسين', phone: '01000002222', lat: 30.0569, lng: 31.1995},
        {name: 'مستشفى الرعايه', address: 'الإسكندرية - سيدي جابر', phone: '01000003333', lat: 31.2001, lng. 29.8833},
        {name: 'مستشفى华山 الطبي', address: 'المقطم - الحي السابع', phone: '01000004444', lat: 30.0939, lng: 31.3252},
        {name: 'مستشفى طوارئ الصعيد', address: 'أسيوط - شارع الد频道', phone: '01000005555', lat: 27.1854, lng: 31.1689}
    ];
    
    // Get user location
    if (!navigator.geolocation) {
        showEmergencyList(emergencyHospitals);
        return;
    }
    
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const userLat = position.coords.latitude;
            const userLng = position.coords.longitude;
            
            // Sort by distance
            emergencyHospitals.sort((a, b) => {
                const distA = Math.sqrt(Math.pow(a.lat - userLat, 2) + Math.pow(a.lng - userLng, 2));
                const distB = Math.sqrt(Math.pow(b.lat - userLat, 2) + Math.pow(b.lng - userLng, 2));
                return distA - distB;
            });
            
            showEmergencyList(emergencyHospitals);
        },
        () => {
            showEmergencyList(emergencyHospitals);
        }
    );
}

function showEmergencyList(hospitals) {
    let html = `
        <div style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);z-index:10000;display:flex;align-items:center;justify-content:center;">
            <div style="background:white;padding:30px;border-radius:20px;max-width:450px;width:90%;max-height:80vh;overflow-y:auto;">
                <h2 style="color:#e74c3c;text-align:center;margin:0 0 20px;">
                    🚨 الطوارئ - أقرب مستشفيات
                </h2>
    `;
    
    hospitals.slice(0, 5).forEach((hospital, i) => {
        html += `
            <div style="background:#fef2f2;padding:15px;border-radius:15px;margin-bottom:15px;border:2px solid #e74c3c;">
                <h3 style="margin:0 0 5px;color:#c0392b;">${i+1}. ${hospital.name}</h3>
                <p style="margin:0 0 10px;color:#666;font-size:0.9rem;">📍 ${hospital.address}</p>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                    <button onclick="callEmergency('${hospital.phone}')" style="background:#e74c3c;color:white;border:none;padding:10px 20px;border-radius:10px;cursor:pointer;flex:1;">
                        📞 اتصال
                    </button>
                    <button onclick="openLocation('${hospital.address}')" style="background:#3498db;color:white;border:none;padding:10px 20px;border-radius:10px;cursor:pointer;flex:1;">
                        🗺️ خريطة
                    </button>
                </div>
            </div>
        `;
    });
    
    html += `
        <button onclick="document.getElementById('emergencyModal').remove()" style="width:100%;padding:15px;background:#95a5a6;color:white;border:none;border-radius:15px;margin-top:10px;">
       关闭
        </button>
            </div>
        </div>
    `;
    
    const modal = document.createElement('div');
    modal.id = 'emergencyModal';
    modal.innerHTML = html;
    document.body.appendChild(modal);
}

function callEmergency(phone) {
    window.open(`tel:${phone}`);
    showToast('جاري الاتصال بال مستشفى!');
}

function openLocation(address) {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
    showToast('فتح خريطة الموقع!');
}

function toggleMenu() {
    document.getElementById('navMenu')?.classList.toggle('show');
}

function bookDoctor(name, whatsapp) {
    const msg = `مرحبا د. ${name.replace('د. ', '')}، أود حجز موعد`;
    window.open(`https://wa.me/20${whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
    showToast(`تم فتح واتساب مع ${name}`);
}

function showDoctorBookingModal(docName, docPhone) {
    document.getElementById('selectedDoctorName').textContent = docName;
    document.getElementById('doctorBookingModal').classList.add('active');
    document.getElementById('doctorBookingForm').dataset.phone = docPhone;
    document.getElementById('doctorBookingForm').dataset.name = 'د. ' + docName;
}

function closeDoctorBookingModal() {
    document.getElementById('doctorBookingModal').classList.remove('active');
}

function openDoctorBooking(docName, docPhone) {
    const shortName = docName.replace('د. ', '');
    showDoctorBookingModal(shortName, docPhone);
}

// Doctors data
const doctors = [
    {name: 'د. أحمد محمود', spec: 'قلب وباطنة', phone: '01021234567', rating: 5.0, color: '#ff6b6b'},
    {name: 'د. سارة المنصور', spec: 'أطفال', phone: '01098765432', rating: 4.9, color: '#a8e6cf'},
    {name: 'د. علي حسن', spec: 'عظام', phone: '01123456789', rating: 4.8, color: '#fdcb6e'},
    {name: 'د. ليلى فوزي', spec: 'جلدية', phone: '01234567890', rating: 5.0, color: '#74b9ff'},
    {name: 'د. محمد السيد', spec: 'أعصاب', phone: '01011112222', rating: 4.9, color: '#fd79a8'},
    {name: 'د. فاطمة أحمد', spec: 'أسنان', phone: '01111223344', rating: 4.7, color: '#00b894'},
    {name: 'د. نورا سالم', spec: 'نفسي', phone: '01222334455', rating: 4.8, color: '#2d3436'},
    {name: 'د. هبة محمود', spec: 'نساء', phone: '01333445566', rating: 5.0, color: '#d63031'},
    {name: 'د. خالد عبدالله', spec: 'غدد صماء', phone: '01444556677', rating: 4.9, color: '#e6b800'},
    {name: 'د. رنا عيسى', spec: 'كلى', phone: '01555667788', rating: 4.6, color: '#00cec9'},
    {name: 'د. سميرة طه', spec: 'روماتيزم', phone: '01666778899', rating: 4.7, color: '#6c5ce7'},
    {name: 'د. ياسمين كريم', spec: 'تخسيس', phone: '01777889900', rating: 4.9, color: '#00b894'},
    {name: 'د. أيمن صالح', spec: 'تغذية', phone: '01888990011', rating: 4.8, color: '#fdcb6e'},
    {name: 'د. منى عادل', spec: 'أسرة', phone: '01999001122', rating: 4.6, color: '#a29bfe'},
    {name: 'د. عمر خالد', spec: 'طوارئ', phone: '01111002233', rating: 4.7, color: '#ff7675'},
    {name: 'د. سلمى رضوان', spec: 'صدرية', phone: '01222113344', rating: 4.9, color: '#00cec9'},
    {name: 'د. بسام نبيل', spec: 'دم', phone: '01333224455', rating: 4.8, color: '#fd79a8'},
    {name: 'د. لمياء زكي', spec: 'عيون', phone: '01444335566', rating: 4.7, color: '#00b894'},
    {name: 'د. طارق جلال', spec: 'أنف أذن', phone: '01555446677', rating: 5.0, color: '#fdcb6e'},
    {name: 'د. ريم الشريف', spec: 'تجميل', phone: '01666557788', rating: 4.9, color: '#c0392b'},
    {name: 'د. زينب علي', spec: 'سكري', phone: '01777778889', rating: 4.8, color: '#e17055'},
    {name: 'د. كريم سعيد', spec: 'جراحة عامة', phone: '01888889990', rating: 4.9, color: '#6c5ce7'},
    {name: 'د. هند محمود', spec: 'نفسية أطفال', phone: '01999900011', rating: 5.0, color: '#00b894'},
    {name: 'د. وسام نبيل', spec: 'ليزر', phone: '01111112222', rating: 4.8, color: '#fd79a8'},
    {name: 'د. نادية فؤاد', spec: 'تخدير', phone: '01222223333', rating: 4.7, color: '#74b9ff'},
    {name: 'د. سامح رجب', spec: 'مسالك بولية', phone: '01333334444', rating: 4.9, color: '#00cec9'},
    {name: 'د. رحاب سمير', spec: 'علاج طبيعي', phone: '01444445555', rating: 4.8, color: '#fdcb6e'},
    {name: 'د. أكرم عادل', spec: 'قلب أطفال', phone: '01555556666', rating: 5.0, color: '#ff6b6b'},
    {name: 'د. لينا طارق', spec: 'بشرة ليزر', phone: '01666667777', rating: 4.9, color: '#a8e6cf'},
    {name: 'د. محمود زكي', spec: 'أشعة', phone: '01777778888', rating: 4.7, color: '#6c5ce7'}
]; // 30 doctors total

function populateDoctors() {
    if (!window.location.pathname.includes('doctors.html')) return;
    const grid = document.getElementById('doctors-grid') || document.querySelector('.dashboard-grid');
    if (!grid) return;
    grid.innerHTML = '';
    doctors.forEach((doc, index) => {
        const stars = '★'.repeat(Math.floor(doc.rating)) + (doc.rating % 1 ? '½' : '');
        const card = document.createElement('div');
        card.className = 'doctor-card animate__animated animate__fadeInUp';
        card.style.setProperty('--animate-delay', `${index * 0.1}s`);
card.innerHTML = `
            <div class="doc-image" style="background: ${doc.color};">
                <i class="fas fa-user-md" style="color: white;"></i>
            </div>
            <div class="doc-info">
                <h4 class="doc-name">${doc.name}</h4>
                <span class="doc-spec">${doc.spec}</span>
                <div class="doc-rating">${stars} <span>(${doc.rating})</span></div>
                <div style="margin-bottom:10px;font-size:0.85rem;color:var(--text-light);">30 دقيقة انتظار</div>
                <button class="book-btn" onclick="openDoctorBooking('${doc.name}', '${doc.phone}')" style="padding:10px 20px;">📅 حجز مع ${doc.name.split(' ')[2]}</button>
            </div>
        `;
        grid.appendChild(card);
    });
    showToast('تم تحميل 30 طبيب متخصص!');
}

function openBookingForm(prefillData = '') {
    location.href = 'booking.html#' + prefillData;
    showToast('فتح نموذج الحجز مع الطبيب المختار');
}

function populateBookingDoctors() {
    const selects = document.querySelectorAll('select[name="doctor"]');
    selects.forEach(select => {
        select.innerHTML = '<option value="">اختر الطبيب</option>';
        doctors.forEach(doc => {
            const option = document.createElement('option');
            option.value = `${doc.name}|${doc.phone}`;
            option.textContent = `${doc.name} - ${doc.spec}`;
            select.appendChild(option);
        });
    });
    // Prefill from URL
    const urlData = new URLSearchParams(window.location.hash.slice(1));
    if (urlData.get('doctor')) {
        const form = document.getElementById('bookingForm');
        if (form) form.querySelector('[name=doctor]').value = urlData.get('doctor');
        showToast('تم اختيار الطبيب من صفحة الأطباء');
    }
    if (document.querySelector('.booking-form') || document.getElementById('bookingModal')) {
        showToast('تم تحميل قائمة الأطباء');
    }
}

function updateActiveNav() {
    const links = document.querySelectorAll('.nav-links a');
    const current = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach(link => {
        link.parentElement.classList.remove('active-nav');
        if (link.getAttribute('href') === current) {
            link.parentElement.classList.add('active-nav');
        }
    });
}

function toggleChat() {
    const bubble = document.getElementById('chat-bubble');
    if (bubble) bubble.click();
}

function initPage() {
    updateAuthUI();
    document.querySelector('.menu-toggle')?.addEventListener('click', toggleMenu);
    document.getElementById('chat-bubble')?.addEventListener('click', toggleChat);
    updateActiveNav();
    populateDoctors();
    populateBookingDoctors();
}

// Init
document.addEventListener('DOMContentLoaded', initPage);

