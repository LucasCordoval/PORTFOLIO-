const darkModeToggle = document.getElementById('dark-mode-toggle');
const body = document.body;

const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
const currentTheme = localStorage.getItem('theme');


if (currentTheme === 'light' || (!currentTheme && !prefersDarkScheme.matches)) {
    body.setAttribute('data-theme', 'light');
    darkModeToggle.textContent = 'Modo Escuro';
} else {
    body.setAttribute('data-theme', 'dark');
    darkModeToggle.textContent = ' Modo Claro';
}


darkModeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    body.setAttribute('data-theme', newTheme);
    darkModeToggle.textContent = newTheme === 'dark' ? ' Modo Claro' : ' Modo Escuro';

    localStorage.setItem('theme', newTheme);
});

// Smooth scroll para links internos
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

// Animação de entrada para elementos
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.card, .item-educacao, .soft-skills, .hard-skills').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

function enviarFormulario(e) {
    e.preventDefault();
    alert("Mensagem enviada com sucesso!");
    e.target.reset();
    return false;
}

let tel = document.getElementById("tel")
tel.addEventListener("input", () => {
    let TEL = document.getElementById("tel").value
    TEL = TEL.slice(0, 15)
    document.getElementById("tel").value = TEL

    if (TEL[0] != "(") {
        if (TEL[0] != undefined) {
            document.getElementById("tel").value = TEL.slice(0, 0) + "(" + TEL.slice(0)
        }
    }
    if (TEL[3] != ")") {
        if (TEL[3] != undefined) {
            document.getElementById("tel").value = TEL.slice(0, 3) + ")" + TEL.slice(3)
        }
    }
    if (TEL[4] != " ") {
        if (TEL[4] != undefined) {
            document.getElementById("tel").value = TEL.slice(0, 4) + " " + TEL.slice(4)
        }
    }
    if (TEL[10] != "-") {
        if (TEL[10] != undefined) {
            document.getElementById("tel").value = TEL.slice(0, 10) + "-" + TEL.slice(10)
        }
    }
});
// Modal do projeto
const modal = document.getElementById("modalProjeto");
const abrirModal = document.querySelector(".abrir-modal");
const fecharModal = document.querySelector(".modal .close");

abrirModal.onclick = () => {
    modal.style.display = "block";
}

fecharModal.onclick = () => {
    modal.style.display = "none";
}

window.onclick = (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
}

function typeWriter(e) {
    const textoArray = e.innerHTML.split('')
    e.innerHTML = ''
    textoArray.forEach((letra, i) => {
        setTimeout(() => e.innerHTML += letra, 75 * i)
    });
}
const texto = document.querySelector('h1')
typeWriter(texto)


