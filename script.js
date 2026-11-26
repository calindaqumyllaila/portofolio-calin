/**
 * Konfigurasi Tailwind CSS Kustom untuk Font Inter & Palet Soft Blue
 */
if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          sans: ['"Inter"', 'system-ui', 'sans-serif'],
        },
        colors: {
          softblue: {
            bg: '#F4F9FF',
            surface: '#E0F2FE',
            border: '#BAE6FD',
            sky: '#38BDF8',
            primary: '#0284C7',
            dark: '#0369A1',
            ink: '#0F172A',
          }
        },
        boxShadow: {
          'soft': '0 10px 30px -10px rgba(2, 132, 199, 0.14)',
          'soft-lg': '0 20px 40px -15px rgba(2, 132, 199, 0.22)',
        }
      }
    }
  };
}

/**
 * Kamus terjemahan lengkap Bahasa Indonesia (id) dan Bahasa Inggris (en)
 */
const translations = {
  id: {
    nav_about: 'Tentang',
    nav_projects: 'Projek',
    nav_skills: 'Skill',
    nav_certificates: 'Sertifikat',
    nav_contact: 'Kontak',
    hero_greeting: 'Selamat Datang',
    hero_subtitle: 'Siswi SMKN 1 Blitar • Jurusan TJKT',
    hero_desc: 'Berfokus pada pembelajaran Teknik Jaringan Komputer dan Telekomunikasi, administrasi infrastruktur jaringan, pengelolaan basis data, serta pengembangan aplikasi yang rapi dan bermanfaat.',
    hero_cta_projects: 'Lihat Projek',
    hero_cta_contact: 'Hubungi Saya',
    hero_badge: 'Siswi TJKT • SMKN 1 Blitar',
    about_tag: 'Profil Singkat',
    about_title: 'Tentang Saya',
    about_p1: 'Saya adalah siswi SMKN 1 Blitar jurusan TJKT (Teknik Jaringan Komputer dan Telekomunikasi).',
    about_p2: 'Saya antusias mempelajari administrasi jaringan komputer, pengelolaan database, dan pengembangan aplikasi. Melalui berbagai kegiatan praktik laboratorium di sekolah maupun pembuatan projek mandiri, saya terus mengasah ketelitian dalam merancang struktur basis data, mengonfigurasi perangkat jaringan, dan membangun solusi sistem yang fungsional.',
    about_school_label: 'Institusi Pendidikan',
    about_major_label: 'Kompetensi Keahlian',
    about_major_val: 'Jurusan TJKT',
    projects_tag: 'Karya & Praktik',
    projects_title: 'Projek Saya',
    projects_subtitle: 'Dua projek utama di bidang perancangan basis data dan sistem aplikasi kasir. Klik kartu atau gambar untuk membuka tampilan preview layar penuh.',
    proj1_title: 'Projek Database',
    proj1_desc: 'Perancangan skema tabel, relasi antar entitas (ERD), dan pengelolaan query SQL untuk memastikan penyimpanan data terstruktur, konsisten, dan mudah diakses.',
    proj1_tag3: 'Desain ERD',
    proj2_title: 'Projek Aplikasi Kasir',
    proj2_desc: 'Aplikasi kasir (Point of Sale) untuk pencatatan transaksi penjualan, perhitungan total belanja secara otomatis, serta manajemen data produk dan laporan transaksi.',
    proj2_tag2: 'Antarmuka Kasir',
    proj2_tag3: 'Integrasi Database',
    zoom_label: 'Preview Layar Penuh',
    btn_view_detail: 'Lihat Preview',
    skills_tag: 'Kompetensi Teknis',
    skills_title: 'Skill Saya',
    skills_subtitle: 'Daftar keahlian di bidang Teknik Jaringan Komputer dan Telekomunikasi (TJKT) serta teknologi informasi yang saya pelajari dan terapkan.',
    skill_cat1: 'Jaringan Komputer',
    skill_c1_1: 'Konfigurasi Router & Mikrotik',
    skill_c1_2: 'Instalasi Jaringan LAN & WLAN',
    skill_c1_3: 'Pengkabelan UTP & Fiber Optic',
    skill_c1_4: 'Subnetting IP & Troubleshooting Jaringan',
    skill_cat2: 'Database & Sistem',
    skill_c2_1: 'Perancangan & Pengelolaan Database (MySQL)',
    skill_c2_2: 'Pembuatan Query & Relasi Tabel (ERD)',
    skill_c2_3: 'Administrasi Sistem Operasi Windows & Linux',
    skill_c2_4: 'Perawatan & Perakitan Perangkat Keras PC',
    skill_cat3: 'Perangkat Lunak & Web',
    skill_c3_1: 'Pengembangan Aplikasi Kasir (POS)',
    skill_c3_2: 'HTML & CSS Dasar',
    skill_c3_4: 'Microsoft Office & Dokumentasi Teknis',
    cert_tag: 'Pencapaian & Kompetensi',
    cert_title: 'Sertifikat',
    cert_subtitle: 'Bukti sertifikasi resmi uji kompetensi keahlian di bidang jaringan komputer dan telekomunikasi.',
    cert_doc_label: 'Dokumen Kompetensi Resmi',
    cert_badge: 'Tersertifikasi UTK',
    cert1_title: 'Sertifikat UTK (Uji Terampil / Kompetensi)',
    cert1_desc: 'Sertifikat resmi hasil Uji Terampil / Kompetensi (UTK) yang memvalidasi penguasaan praktik jaringan komputer dan telekomunikasi di SMKN 1 Blitar.',
    btn_view_cert: 'Lihat Sertifikat',
    contact_tag: 'Mari Terhubung',
    contact_title: 'Kontak Saya',
    contact_subtitle: 'Ingin berdiskusi seputar jaringan komputer, database, atau proyek kolaborasi? Silakan hubungi saya langsung melalui alamat email berikut.',
    contact_email_label: 'Alamat Email',
    contact_email_hint: 'Klik tombol di bawah untuk mengirim email langsung atau menyalin alamat email.',
    btn_send_email: 'Kirim Email',
    btn_copy: 'Salin Email',
    btn_close: 'Tutup',
    toast_copied: 'Email aloeloelinnn@gmail.com berhasil disalin!',
    toast_copy_fail: 'Gagal menyalin alamat email secara otomatis.'
  },
  en: {
    nav_about: 'About',
    nav_projects: 'Projects',
    nav_skills: 'Skills',
    nav_certificates: 'Certificates',
    nav_contact: 'Contact',
    hero_greeting: 'Welcome',
    hero_subtitle: 'Student at SMKN 1 Blitar • Majoring in TJKT',
    hero_desc: 'Focused on Computer Network and Telecommunications Engineering, network infrastructure administration, database management, and building clean, practical software applications.',
    hero_cta_projects: 'View Projects',
    hero_cta_contact: 'Contact Me',
    hero_badge: 'TJKT Student • SMKN 1 Blitar',
    about_tag: 'Brief Profile',
    about_title: 'About Me',
    about_p1: 'I am a student at SMKN 1 Blitar majoring in TJKT (Computer Network and Telecommunications Engineering).',
    about_p2: 'I am enthusiastic about learning computer network administration, database management, and application development. Through hands-on school laboratory practices and personal projects, I continuously refine my precision in designing database structures, configuring network devices, and building functional system solutions.',
    about_school_label: 'Educational Institution',
    about_major_label: 'Field of Expertise',
    about_major_val: 'TJKT Major',
    projects_tag: 'Works & Practice',
    projects_title: 'My Projects',
    projects_subtitle: 'Two core projects in database design and cashier application systems. Click any card or image to open a full-screen preview.',
    proj1_title: 'Database Project',
    proj1_desc: 'Designing table schemas, entity-relationship diagrams (ERD), and SQL query management to ensure structured, consistent, and accessible data storage.',
    proj1_tag3: 'ERD Design',
    proj2_title: 'Cashier Application Project',
    proj2_desc: 'A Point of Sale (POS) cashier application for recording sales transactions, automating total calculations, and managing product records and reports.',
    proj2_tag2: 'POS Interface',
    proj2_tag3: 'Database Integration',
    zoom_label: 'Full-Screen Preview',
    btn_view_detail: 'View Preview',
    skills_tag: 'Technical Competencies',
    skills_title: 'My Skills',
    skills_subtitle: 'A structured overview of my skills in Computer Network & Telecommunications Engineering (TJKT) and information technology.',
    skill_cat1: 'Computer Networking',
    skill_c1_1: 'Router & Mikrotik Configuration',
    skill_c1_2: 'LAN & WLAN Network Installation',
    skill_c1_3: 'UTP & Fiber Optic Cabling',
    skill_c1_4: 'IP Subnetting & Network Troubleshooting',
    skill_cat2: 'Database & Systems',
    skill_c2_1: 'Database Design & Management (MySQL)',
    skill_c2_2: 'SQL Queries & Table Relationships (ERD)',
    skill_c2_3: 'Windows & Linux OS Administration',
    skill_c2_4: 'PC Hardware Assembly & Maintenance',
    skill_cat3: 'Software & Web',
    skill_c3_1: 'Cashier (POS) Application Development',
    skill_c3_2: 'Basic HTML & CSS',
    skill_c3_4: 'Microsoft Office & Technical Documentation',
    cert_tag: 'Achievements & Credentials',
    cert_title: 'Certificates',
    cert_subtitle: 'Official competency certification earned in computer networking and telecommunications.',
    cert_doc_label: 'Official Competency Credential',
    cert_badge: 'UTK Certified',
    cert1_title: 'UTK Competency Certificate',
    cert1_desc: 'Official Competency Test (UTK) certificate validating practical proficiency in computer networking and telecommunications at SMKN 1 Blitar.',
    btn_view_cert: 'View Certificate',
    contact_tag: "Let's Connect",
    contact_title: 'Contact Me',
    contact_subtitle: 'Would you like to discuss computer networks, databases, or collaborative projects? Feel free to contact me directly via the email address below.',
    contact_email_label: 'Email Address',
    contact_email_hint: 'Click the buttons below to send an email directly or copy the email address.',
    btn_send_email: 'Send Email',
    btn_copy: 'Copy Email',
    btn_close: 'Close',
    toast_copied: 'Email aloeloelinnn@gmail.com copied to clipboard!',
    toast_copy_fail: 'Unable to copy email address automatically.'
  }
};

let currentLang = 'id';

/**
 * Mengubah bahasa seluruh halaman secara real-time antara 'id' dan 'en'
 */
function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;

  // Perbarui seluruh elemen dengan atribut data-i18n
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const translatedText = translations[lang][key];
    if (translatedText !== undefined) {
      el.textContent = translatedText;
    }
  });

  // Perbarui tampilan tombol aktif pada pengalih bahasa [ ID | EN ]
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const btnLang = btn.getAttribute('data-lang-btn');
    if (btnLang === lang) {
      btn.classList.add('bg-[#0284C7]', 'text-white', 'shadow-sm');
      btn.classList.remove('text-[#334155]', 'hover:text-[#0F172A]');
    } else {
      btn.classList.remove('bg-[#0284C7]', 'text-white', 'shadow-sm');
      btn.classList.add('text-[#334155]', 'hover:text-[#0F172A]');
    }
  });
}

/**
 * Fallback otomatis apabila file gambar lokal belum tersedia atau gagal dirender browser
 */
function handleImageFallback(imgElement, fallbackId) {
  if (!imgElement) return;
  imgElement.classList.add('hidden');
  const fallbackEl = document.getElementById(fallbackId);
  if (fallbackEl) {
    fallbackEl.classList.remove('hidden');
  }
}

/**
 * Toggle menu navigasi mobile
 */
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const iconMenuOpen = document.getElementById('iconMenuOpen');
const iconMenuClose = document.getElementById('iconMenuClose');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden');
    iconMenuOpen.classList.toggle('hidden', !isHidden);
    iconMenuClose.classList.toggle('hidden', isHidden);
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      iconMenuOpen.classList.remove('hidden');
      iconMenuClose.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/**
 * Membuka Modal Preview Layar Penuh untuk Projek & Sertifikat
 */
function openPreviewModal(imgId, fallbackId, itemKey) {
  const modal = document.getElementById('previewModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalVisualContainer = document.getElementById('modalVisualContainer');

  const dict = translations[currentLang] || translations.id;
  const title = dict[itemKey + '_title'] || '';
  const description = dict[itemKey + '_desc'] || '';

  const sourceImg = document.getElementById(imgId);
  const fallbackEl = document.getElementById(fallbackId);

  modalTitle.textContent = title;
  modalDescription.textContent = description;
  modalVisualContainer.innerHTML = '';

  if (sourceImg && !sourceImg.classList.contains('hidden') && sourceImg.naturalWidth > 0) {
    const fullImg = document.createElement('img');
    fullImg.src = sourceImg.src;
    fullImg.alt = title;
    fullImg.className = 'max-h-[60vh] w-auto rounded-2xl object-contain shadow-md';
    modalVisualContainer.appendChild(fullImg);
  } else if (fallbackEl) {
    const clonedFallback = fallbackEl.cloneNode(true);
    clonedFallback.classList.remove('hidden');
    clonedFallback.classList.add('w-full', 'min-h-[280px]', 'rounded-2xl');
    modalVisualContainer.appendChild(clonedFallback);
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

/**
 * Menutup Modal Preview Layar Penuh
 */
function closePreviewModal() {
  const modal = document.getElementById('previewModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closePreviewModal();
  }
});

/**
 * Menyalin alamat email aloeloelinnn@gmail.com ke clipboard + notifikasi toast dwibahasa
 */
let toastTimeout;
function copyEmailToClipboard() {
  const emailText = document.getElementById('emailAddressText').textContent.trim();
  const dict = translations[currentLang] || translations.id;

  try {
    const tempInput = document.createElement('textarea');
    tempInput.value = emailText;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'absolute';
    tempInput.style.left = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(tempInput);

    if (successful) {
      showToast(dict.toast_copied);
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(emailText)
        .then(() => showToast(dict.toast_copied))
        .catch(() => showToast(dict.toast_copy_fail));
    } else {
      showToast(dict.toast_copy_fail);
    }
  } catch (err) {
    showToast(dict.toast_copy_fail);
  }
}

/**
 * Menampilkan notifikasi toast di pojok kanan bawah
 */
function showToast(message) {
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMessage');
  toastMsg.textContent = message;

  toast.classList.remove('translate-y-20', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('translate-y-20', 'opacity-0');
    toast.classList.remove('translate-y-0', 'opacity-100');
  }, 3000);
}
