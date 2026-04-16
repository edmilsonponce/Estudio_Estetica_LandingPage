const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleMenu() {
        const isOpen = mobileMenu.classList.contains('translate-x-0');

        if (isOpen) {
            // Cerrar
            mobileMenu.classList.remove('translate-x-0');
            mobileMenu.classList.add('translate-x-full');
            menuIcon.textContent = 'menu';
            menuIcon.style.transform = 'rotate(0deg)';
            document.body.style.overflow = ''; // Habilitar scroll
        } else {
            // Abrir
            mobileMenu.classList.remove('translate-x-full');
            mobileMenu.classList.add('translate-x-0');
            menuIcon.textContent = 'close';
            menuIcon.style.transform = 'rotate(90deg)';
            document.body.style.overflow = 'hidden'; // Bloquear scroll
        }
    }

    menuBtn.addEventListener('click', toggleMenu);

    // Cerrar al hacer clic en enlaces
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('translate-x-0')) {
                toggleMenu();
            }
        });
    });

    document.getElementById('whatsapp-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue

    // 1. Capturar los valores del formulario
    const name = document.getElementById('form-name').value;
    const service = document.getElementById('form-service').value;
    const message = document.getElementById('form-message').value;
    const phone = "34666000000"; // Tu número con código de país

    // 2. Crear el mensaje formateado
    const text = `Hola ! 👋%0A%0A` +
                 `Me llamo *${name}* y estoy interesada en el servicio de *${service}*.%0A%0A` +
                 `*Mensaje:* ${message}`;

    // 3. Construir la URL de WhatsApp
    const whatsappUrl = `https://wa.me/${phone}?text=${text}`;

    // 4. Abrir en una nueva pestaña
    window.open(whatsappUrl, '_blank');
});