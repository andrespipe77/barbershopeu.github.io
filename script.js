// Loader
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 1500);
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Scroll reveal
const revealElements = document.querySelectorAll('.servicio-card, .barbero-card, .stat-item, .galeria-item, .info-item');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// Booking System
const reservaForm = document.getElementById('reservaForm');
const reservasList = document.getElementById('reservasList');
const misReservasSection = document.getElementById('misReservas');

let reservas = JSON.parse(localStorage.getItem('reservas_usa')) || [];
actualizarListaReservas();

// Set min date to today
const fechaInput = document.getElementById('fecha');
const today = new Date().toISOString().split('T')[0];
fechaInput.setAttribute('min', today);

reservaForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const reserva = {
        id: Date.now(),
        nombre: document.getElementById('nombre').value,
        telefono: document.getElementById('telefono').value,
        servicio: document.getElementById('servicio').value,
        servicioTexto: document.getElementById('servicio').options[document.getElementById('servicio').selectedIndex].text,
        barbero: document.getElementById('barbero').value,
        barberoTexto: document.getElementById('barbero').options[document.getElementById('barbero').selectedIndex].text,
        fecha: document.getElementById('fecha').value,
        hora: document.getElementById('hora').value,
        notas: document.getElementById('notas').value
    };

    reservas.push(reserva);
    localStorage.setItem('reservas_usa', JSON.stringify(reservas));

    mostrarModal(reserva);
    reservaForm.reset();
    actualizarListaReservas();
    enviarWhatsApp(reserva);
});

function mostrarModal(reserva) {
    const modal = document.getElementById('modal');
    const modalText = document.getElementById('modalText');

    modalText.innerHTML = `
        <strong>${reserva.nombre}</strong>, your appointment is confirmed.<br><br>
        <strong>Service:</strong> ${reserva.servicioTexto}<br>
        <strong>Barber:</strong> ${reserva.barberoTexto}<br>
        <strong>Date:</strong> ${formatearFecha(reserva.fecha)} at ${reserva.hora}
    `;

    modal.classList.add('active');
}

function cerrarModal() {
    document.getElementById('modal').classList.remove('active');
}

function actualizarListaReservas() {
    if (reservas.length === 0) {
        misReservasSection.style.display = 'none';
        return;
    }

    misReservasSection.style.display = 'block';
    reservasList.innerHTML = '';

    reservas.forEach(reserva => {
        const item = document.createElement('div');
        item.className = 'reserva-item';
        item.innerHTML = `
            <div class="reserva-info">
                <h4>${reserva.servicioTexto}</h4>
                <p>With ${reserva.barberoTexto} — ${formatearFecha(reserva.fecha)} at ${reserva.hora}</p>
            </div>
            <div class="reserva-actions">
                <button class="btn-delete" onclick="eliminarReserva(${reserva.id})">Cancel</button>
            </div>
        `;
        reservasList.appendChild(item);
    });
}

function eliminarReserva(id) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        reservas = reservas.filter(r => r.id !== id);
        localStorage.setItem('reservas_usa', JSON.stringify(reservas));
        actualizarListaReservas();
    }
}

function enviarWhatsApp(reserva) {
    const mensaje = `Hi, I just booked an appointment at Blade & Crown:%0A%0A` +
        `*Name:* ${reserva.nombre}%0A` +
        `*Service:* ${reserva.servicioTexto}%0A` +
        `*Barber:* ${reserva.barberoTexto}%0A` +
        `*Date:* ${reserva.fecha}%0A` +
        `*Time:* ${reserva.hora}%0A` +
        `*Phone:* ${reserva.telefono}%0A` +
        (reserva.notas ? `*Notes:* ${reserva.notas}` : '');

    window.open(`https://wa.me/?text=${mensaje}`, '_blank');
}

function formatearFecha(fechaStr) {
    const fecha = new Date(fechaStr + 'T00:00:00');
    return fecha.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Close modal on outside click
document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal')) {
        cerrarModal();
    }
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});