let weeks = JSON.parse(localStorage.getItem('tangoWeeks')) || initializeDefaultWeeks();
let currentWeek = null;

function initializeDefaultWeeks() {
    return [
        {
            id: 1,
            number: 1,
            topic: "Tangoya Giriş",
            music: "Carlos Gardel - Mi Buenos Aires Querido",
            homework: "Tango tarihçesini araştırın (1 sayfa)",
            timeSlots: [
                {
                    number: 1,
                    title: "Tanışma ve Tango Nedir?",
                    content: "Sınıf tanışması, tango müzik ve dansı hakkında giriş, yeni başlayan sınıf için temel bilgiler"
                },
                {
                    number: 2,
                    title: "Tango Tarihçesi",
                    content: "Tangonun Buenos Aires'te ortaya çıkışı, 19. yüzyıldan günümüze gelişimi, önemli dönemler"
                },
                {
                    number: 3,
                    title: "Tango Müziğini Dinleme",
                    content: "3 önemli orkestra: Orquesta Tipica, Juan D'Arienzo, Sexteto Mayor — parça dinletisi"
                },
                {
                    number: 4,
                    title: "Müzik Eşliğinde Yürüme",
                    content: "Müzik ritmine uyum, yürüyüş becerisi geliştirme, adım tutarlılığı çalışması"
                },
                {
                    number: 5,
                    title: "Adımlar: İleri, Yan, Geri",
                    content: "Temel adım hareketleri: İleri adım, yan adım, geri adım — teknik ve postür"
                },
                {
                    number: 6,
                    title: "Konuyu Toplama ve Sorular",
                    content: "Dersin özeti, öğrenilen konuların tekrarı, öğrencilerin sorularını yanıtlama"
                }
            ]
        }
    ];
}

function init() {
    renderWeeksList();
    document.getElementById('addWeekBtn').addEventListener('click', addNewWeek);
    document.getElementById('backBtn').addEventListener('click', goBackToList);
    document.getElementById('saveWeekBtn').addEventListener('click', saveWeekChanges);
}

function renderWeeksList() {
    const grid = document.getElementById('weeksGrid');
    grid.innerHTML = '';
    weeks.forEach((week, i) => {
        const card = document.createElement('div');
        card.className = 'week-card';
        card.style.animationDelay = `${i * 0.08}s`;
        card.innerHTML = `
            <div class="card-number">Hafta ${week.number}</div>
            <div class="card-title">${week.topic || 'Konu belirtilmedi'}</div>
            <div class="card-meta">${week.music || 'Müzik eklenmedi'}</div>
            <div class="card-corner">${week.number}</div>
        `;
        card.addEventListener('click', () => showWeekDetails(week.id));
        grid.appendChild(card);
    });
}

function showWeekDetails(weekId) {
    currentWeek = weeks.find(w => w.id === weekId);
    if (!currentWeek) return;

    document.getElementById('pageHome').style.display = 'none';
    document.getElementById('pageDetail').style.display = 'block';

    document.getElementById('weekTitle').textContent = `Hafta ${currentWeek.number} — ${currentWeek.topic}`;
    document.getElementById('lessonTopic').value = currentWeek.topic;
    document.getElementById('lessonMusic').value = currentWeek.music;
    document.getElementById('lessonHomework').value = currentWeek.homework;

    renderTimeSlots();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderTimeSlots() {
    const container = document.getElementById('timeSlotsContainer');
    container.innerHTML = '';
    currentWeek.timeSlots.forEach((slot, i) => {
        const el = document.createElement('div');
        el.className = 'time-slot';
        el.style.animationDelay = `${i * 0.07}s`;
        el.innerHTML = `
            <div class="time-slot-header">
                <div class="time-slot-number">${slot.number}</div>
                <div class="slot-meta">
                    <div class="slot-name">${slot.title}</div>
                </div>
            </div>
            <div class="time-slot-body">
                <textarea class="slot-textarea" placeholder="Bu bölümün içeriğini yazın...">${slot.content || ''}</textarea>
            </div>
        `;
        container.appendChild(el);
    });
}

function goBackToList() {
    document.getElementById('pageDetail').style.display = 'none';
    document.getElementById('pageHome').style.display = 'block';
    renderWeeksList();
    currentWeek = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function addNewWeek() {
    const newNumber = weeks.length > 0 ? Math.max(...weeks.map(w => w.number)) + 1 : 1;
    const newWeek = {
        id: Date.now(),
        number: newNumber,
        topic: `Hafta ${newNumber}`,
        music: '',
        homework: '',
        timeSlots: Array.from({ length: 6 }, (_, i) => ({
            number: i + 1,
            title: `Bölüm ${i + 1}`,
            content: ''
        }))
    };
    weeks.push(newWeek);
    saveToLocalStorage();
    showWeekDetails(newWeek.id);
}

function saveWeekChanges() {
    if (!currentWeek) return;

    currentWeek.topic   = document.getElementById('lessonTopic').value;
    currentWeek.music   = document.getElementById('lessonMusic').value;
    currentWeek.homework = document.getElementById('lessonHomework').value;

    document.querySelectorAll('.slot-textarea').forEach((ta, i) => {
        if (currentWeek.timeSlots[i]) currentWeek.timeSlots[i].content = ta.value;
    });

    saveToLocalStorage();

    const btn = document.getElementById('saveWeekBtn');
    btn.textContent = 'Kaydedildi ✦';
    setTimeout(() => { btn.textContent = 'Değişiklikleri Kaydet'; }, 2000);
}

function saveToLocalStorage() {
    localStorage.setItem('tangoWeeks', JSON.stringify(weeks));
}

window.addEventListener('DOMContentLoaded', init);
