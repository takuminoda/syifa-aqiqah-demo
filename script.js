// Harga contoh demo (placeholder)
var HARGA = {
  'Paket Aqiqah Putri': 2150000, 'Paket Aqiqah Putra': 3500000, 'Paket Aqiqah Prasmanan': 4850000,
  'Nasi Box': 18000, 'Prasmanan': 35000, 'Tumpeng': 350000,
  'Snack Box': 10000, 'Qurban': 0, 'Catering Harian': 0
};
var PER_PAX = ['Nasi Box', 'Prasmanan', 'Snack Box'];

function rupiah(n) { return 'Rp' + n.toLocaleString('id-ID'); }

function hitungEstimasi() {
  var layanan = document.getElementById('f-layanan').value;
  var pax = parseInt(document.getElementById('f-pax').value, 10) || 0;
  var harga = HARGA[layanan] || 0;
  var el = document.getElementById('estimasi');
  if (!harga) { el.textContent = 'Estimasi: tanya admin via WhatsApp'; return 0; }
  var total = PER_PAX.indexOf(layanan) >= 0 ? harga * pax : harga;
  el.textContent = 'Estimasi: ' + rupiah(total) + '*';
  return total;
}
document.getElementById('f-layanan').addEventListener('change', hitungEstimasi);
document.getElementById('f-pax').addEventListener('input', hitungEstimasi);
hitungEstimasi();

// Klik kartu paket/layanan -> form terisi otomatis
document.querySelectorAll('[data-layanan]').forEach(function (card) {
  card.addEventListener('click', function () {
    document.getElementById('f-layanan').value = card.getAttribute('data-layanan');
    hitungEstimasi();
    document.getElementById('pesan').scrollIntoView({ behavior: 'smooth' });
    setTimeout(function () { document.getElementById('f-nama').focus({ preventScroll: true }); }, 600);
  });
});

// Form pesan -> WhatsApp
document.getElementById('booking-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var nama = document.getElementById('f-nama').value.trim();
  var layanan = document.getElementById('f-layanan').value;
  var pax = document.getElementById('f-pax').value;
  var tanggal = document.getElementById('f-tanggal').value;
  var tgl = tanggal
    ? new Date(tanggal + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : '-';
  var total = hitungEstimasi();
  var pesan = 'Halo Catering Syifa Aqiqah, saya ' + nama + ' mau pesan ' + layanan +
              ' untuk ' + pax + ' porsi, acara tanggal ' + tgl + '.' +
              (total ? ' Estimasi di website ' + rupiah(total) + '.' : '') +
              ' Mohon info ketersediaannya, terima kasih.';
  window.open('https://wa.me/6281296849609?text=' + encodeURIComponent(pesan), '_blank');
});

var tglInput = document.getElementById('f-tanggal');
tglInput.min = new Date().toISOString().split('T')[0];

var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (en) {
    if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
