const cards = document.querySelectorAll('.news-card');
    const pageButtons = document.querySelectorAll('.pagination .page');
    const prevBtn = document.querySelector('.pagination .prev');
    const nextBtn = document.querySelector('.pagination .next');

    const cardsPerPage = 3; 
    let currentPage = 1;
    const totalPages = Math.ceil(cards.length / cardsPerPage);

    function showPage(page) {
        currentPage = page;

        cards.forEach((card, index) => {
            card.classList.remove('show');
            if(index >= (page - 1) * cardsPerPage && index < page * cardsPerPage) {
                card.style.display = 'flex';
                // تأخير بسيط لكل كرت لعمل تأثير تتابع
                setTimeout(() => card.classList.add('show'), 50);
            } else {
                card.style.display = 'none';
            }
        });

        pageButtons.forEach(btn => btn.classList.remove('active'));
        if(pageButtons[page - 1]) pageButtons[page - 1].classList.add('active');

        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;
    }

    pageButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => showPage(index + 1));
    });

    prevBtn.addEventListener('click', () => {
        if(currentPage > 1) showPage(currentPage - 1);
    });

    nextBtn.addEventListener('click', () => {
        if(currentPage < totalPages) showPage(currentPage + 1);
    });

    showPage(1);