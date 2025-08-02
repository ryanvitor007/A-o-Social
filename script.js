

// script.js mais belo desse mundo


// =========================== MENU MOBILE ===========================

// Seleciona os elementos do menu mobile
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Faz um evento de clique no botão hamburguer
mobileMenuToggle.addEventListener('click', function() {
        // Alterna a classe 'active' - mostra/esconde o menuzinho
    navLinks.classList.toggle('active');
});

// Fecha o menu mobile quando clica em um link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        navLinks.classList.remove('active');
    });
});


// =========================== SCROLL ===========================

// Scroll mais suave para links internos (aqueles que começam com #)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Previne o comportamento padrão do link, ações naturais dele, sublinhado, afins.
       
        // Encontra o facto destinado nos links do rodapé.
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Rola suavemente até facto destinado
            target.scrollIntoView({
                behavior: 'smooth', // Animação top
                block: 'start' // Alinha ao topo da tlea do usuário.
            });
        }
    });
});


// =========================== EFEITO NO HEADER AO ROLAR ===========================

// Adiciona evento de scroll na janela
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');

    // Se rolou mais de 100px
    if (window.scrollY > 100) {
        // Torna o header mais opaco e adiciona sombra
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        // Volta ao estado original
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});


// =========================== ANIMAÇÃO DE REVELAÇÃO AO ROLAR ===========================
// Configurações do observador de interseção
const observerOptions = {
    threshold: 0.1, // Dispara quando 10% do elemento está visível
    rootMargin: '0px 0px -50px 0px'  // Margem inferior de 50px
};

// Oobservador
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        // Se o elemento está sendo intersectado (aparecendo na tela do usuário)
        if (entry.isIntersecting) {
            // Adiciona a classe 'revealed' que executa a animação CSS
            entry.target.classList.add('revealed');
        }
    });
}, observerOptions);

// Observa todos os elementos com classe 'scroll-reveal'
document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
});


// =========================== ENVIO DE FORMULÁRIO ===========================
// Adiciona evento de submit no formulário (quando ele existir)
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault(); // Previne o envio real do formulário
    
    // Coleta dados do formulário
    const formData = new FormData(this);
    const nome = formData.get('nome');
    const email = formData.get('email');
    
    // Validação simples
    if (!nome || !email) {
        alert('Por favor, preencha pelo menos o nome e email.');
        return;
    }
    
    // Simula envio do formulário para ver se tá bom
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    // Muda texto do botão e desabilita porque velhos são burros
    submitBtn.textContent = 'ENVIANDO...';
    submitBtn.disabled = true;
    
   // Delay de envio de 2 segundos (simulado)
    setTimeout(() => {
        alert('Obrigado por sua participação! Entraremos em contato em breve.');
        this.reset(); // Limpa o formulário
        submitBtn.textContent = originalText; // Restaura texto original
        submitBtn.disabled = false; // Habilita botão novamente
    }, 2000);
});


// =========================== EFEITOS INTERATIVOS NOS CARDS ===========================

// Adiciona efeitos rolamento aos cards de eventos e depoimentos 
document.querySelectorAll('.event-card, .testimonial-card').forEach(card => {
    // Efeito ao passar o mouse por cima
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)'; // Move para cima e aumenta ligeiramente
        this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)'; // Adiciona sombra
        this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease'; // Transição suave
    });

    // Efeito ao tirar o mouse
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});


// =========================== MODAL DE DOAÇÃO ===========================

// Adiciona funcionalidade aos botões de doação
document.querySelectorAll('.donate-btn, .btn-primary').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault(); // Previne navegação
        
         // Cria modal dinamicamente
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        `;
        
        modal.innerHTML = `
            <div style="
                background: white;
                padding: 40px;
                border-radius: 20px;
                text-align: center;
                max-width: 400px;
                margin: 20px;
            ">
                <h3 style="color: #1e293b; margin-bottom: 20px;">Obrigado pelo interesse!</h3>
                <p style="color: #64748b; margin-bottom: 30px;">
                    Para fazer sua doação, entre em contato conosco pelos canais disponíveis no rodapé 
                    ou compareça diretamente na escola durante o período da campanha.
                </p>
                <button onclick="this.parentElement.parentElement.remove()" style="
                    background: #a855f7;
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 10px;
                    cursor: pointer;
                    font-weight: bold;
                ">Fechar</button>
            </div>
        `;
        
        // Adiciona modal ao body
        document.body.appendChild(modal);
        
        // Fecha modal ao clicar fora dele
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.remove();
            }
        });
    });
});


// =========================== EFEITO PARALLAX ===========================

// Adiciona efeito parallax ao lado direito do hero
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset; // Quantidade rolada
    const heroRight = document.querySelector('.hero-right');

    // Se existe o elemento e ainda está na primeira tela
    if (heroRight && scrolled < window.innerHeight) {
        // Move o elemento mais devagar que o scroll (efeito parallax)
        heroRight.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});


// =========================== ANIMAÇÃO DE CARREGAMENTO ===========================

// Adiciona animação suave ao carregar a página
window.addEventListener('load', function() {
    // Inicialmente, esconde o body
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    // Após 100ms, torna visível com animação
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// =========================== FECHA MENU MOBILE AO CLICAR FORA ===========================
// Fecha menu mobile quando clica fora dele
document.addEventListener('click', function(e) {
    // Se o clique não foi dentro da navegação E o menu está ativo
    if (!e.target.closest('nav') && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active'); // Fecha o menu
    }
});