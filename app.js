document.addEventListener('DOMContentLoaded', () => {
    dovizKurlariniGetir();
});

const dovizKurlariniGetir = async () => {
    const usdAlan = document.getElementById('usd-kur');
    const eurAlan = document.getElementById('eur-kur');

    try {
        const alanAdi = 'open.' + 'er-api.com';
        const apiUrl = 'https://' + alanAdi + '/v6/latest/USD';
        const cevap = await fetch(apiUrl);
        const veri = await cevap.json();

        const usdTry = veri.rates.TRY;
        const eurTry = veri.rates.TRY / veri.rates.EUR;

        usdAlan.textContent = usdTry.toFixed(2) + ' ₺';
        eurAlan.textContent = eurTry.toFixed(2) + ' ₺';
    } catch (hata) {
        usdAlan.textContent = 'Bağlantı Hatası';
        eurAlan.textContent = 'Bağlantı Hatası';
    }
};

const gorevInput = document.getElementById('gorev-input');
const ekleBtn = document.getElementById('ekle-btn');
const gorevListesi = document.getElementById('gorev-listesi');

const gorevEkle = () => {
    const metin = gorevInput.value.trim();

    if (metin === '') {
        alert('Lütfen eklemek istediğiniz görevi yazın!');
        return;
    }

    const li = document.createElement('li');
    li.className = 'list-group-item bg-dark bg-opacity-50 text-white d-flex justify-content-between align-items-center mb-2 rounded border-secondary';

    li.innerHTML = '<span style="cursor: pointer;" onclick="this.classList.toggle(\'tamamlandi\')">' + metin + '</span><button class="btn btn-sm btn-outline-danger" onclick="this.parentElement.remove()">Sil</button>';

    gorevListesi.appendChild(li);
    gorevInput.value = '';
};

ekleBtn.addEventListener('click', gorevEkle);
gorevInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') gorevEkle();
});
