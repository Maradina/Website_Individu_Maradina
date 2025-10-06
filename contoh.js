document.addEventListener('DOMContentLoaded', () => {
    // Definisi elemen-elemen penting
    const joinButton = document.querySelector('.join-btn');
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    const jobCards = document.querySelectorAll('.job-card');
    const chooseWorkTitle = document.getElementById('choose-work-title');
    const chooseWorkCardsContainer = document.getElementById('choose-work-cards-container');

    // Data untuk konten "Choose Work" yang lebih terstruktur
    const jobContent = {
        'freelancer': {
            title: 'You choose Freelancer',
            cards: [
                { id: 'writing', title: 'Penulisan: Artikel, Blog, Copywriting, Penulisan Kreatif.', image: 'images/freelance-writer.jpg' },
                { id: 'design', title: 'Desain Grafis: Logo, Poster, Ilustrasi, UI/UX.', image: 'images/freelance-designer.jpg' },
            ]
        },
        'content-creator': {
            title: 'You choose Content Creator',
            cards: [
                { id: 'video', title: 'Video: YouTube, TikTok, Reels, Editing.', image: 'images/creator-youtube.jpg' },
                { id: 'blogger', title: 'Blogger: Menulis konten blog dan artikel.', image: 'images/blogger.jpg' },
            ]
        },
        'jualan-online': {
            title: 'You choose Jualan Online',
            cards: [
                { id: 'e-commerce', title: 'E-commerce: Menjual produk secara online.', image: 'images/jualan-ecommerce.jpg' },
                { id: 'dropshipping', title: 'Dropshipping: Menjual tanpa stok barang.', image: 'images/jualan-dropshipper.jpg' },
            ]
        }
    };

    // Fungsi untuk mengelola perpindahan halaman utama (Welcome, Main App)
    function switchPage(pageId) {
        const allPages = document.querySelectorAll('.page');
        allPages.forEach(page => {
            page.classList.remove('active');
        });
        document.getElementById(pageId).classList.add('active');
    }

    // Fungsi untuk mengelola perpindahan konten di dalam main-content
    function switchContentSection(sectionId) {
        const allSections = document.querySelectorAll('.content-section');
        allSections.forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionId).classList.add('active');
    }

    // Fungsi untuk memperbarui link navigasi di sidebar
    function updateSidebarNav(activeTarget) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-target') === activeTarget) {
                link.classList.add('active');
            }
        });
    }

    // Fungsi untuk membuat kartu "Choose Work" secara dinamis
    function createChooseWorkCards(cardsData) {
        chooseWorkCardsContainer.innerHTML = '';
        cardsData.forEach(cardData => {
            const card = document.createElement('div');
            card.className = 'card';
            card.dataset.cardId = cardData.id;
            card.innerHTML = `
                <div class="card-image-wrapper">
                    <img src="${cardData.image}" alt="${cardData.title}">
                </div>
                <div class="card-content">
                    <h3>${cardData.title}</h3>
                </div>
                <div class="click-indicator"></div>
            `;
            chooseWorkCardsContainer.appendChild(card);
        });
    }

    // Event listener untuk tombol 'Join'
    if (joinButton) {
        joinButton.addEventListener('click', () => {
            switchPage('main-app');
            switchContentSection('dashboard-content');
            updateSidebarNav('dashboard');
        });
    }

    // Event listener untuk setiap kartu di halaman dashboard
    jobCards.forEach(card => {
        card.addEventListener('click', () => {
            // Hapus kelas 'selected' dari semua kartu dashboard
            jobCards.forEach(c => c.classList.remove('selected'));
            // Tambahkan kelas 'selected' pada kartu yang diklik
            card.classList.add('selected');

            const cardId = card.getAttribute('data-card-id');
            const content = jobContent[cardId];
            
            if (content) {
                if (chooseWorkTitle) {
                    chooseWorkTitle.textContent = content.title;
                }
                if (chooseWorkCardsContainer) {
                    createChooseWorkCards(content.cards);
                }
            }
            
            // Pindah ke halaman "Choose Work"
            switchContentSection('choose-work-content');
            updateSidebarNav('choose-work');
        });
    });

    // Event listener untuk navigasi sidebar
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-target');
            if (target) {
                switchContentSection(target + '-content');
                updateSidebarNav(target);
            }
        });
    });

    // Atur halaman awal saat DOM selesai dimuat
    if (!document.getElementById('welcome-page').classList.contains('active')) {
        updateSidebarNav('dashboard');
        switchContentSection('dashboard-content');
    }
});