const serviceDetails = {
    certificados: {
        category: 'Trámites',
        title: 'Certificados de Estudio',
        description: 'Revisa cómo iniciar la solicitud de un certificado de estudios o una constancia de notas. Confirma los requisitos, plazos y costos vigentes con la institución.',
        requirements: ['Indica qué documento necesitas: certificado o constancia de notas', 'Ten a mano el DNI, grado y años cursados del estudiante', 'Consulta con Secretaría si se requiere formato o pago'],
        action: 'Revisar pasos',
        href: './certificado.html'
    },
    matricula: {
        category: 'Trámites',
        title: 'Proceso de Matrícula',
        description: 'Organiza la matrícula de estudiantes nuevos o la ratificación. Consulta el cronograma, las vacantes y los documentos que solicita la institución para el año vigente.',
        requirements: ['Indica si es matrícula nueva o ratificación', 'Ten a mano los DNI del estudiante y su apoderado', 'Confirma fechas, vacantes y documentos con la institución'],
        action: 'Ver pasos',
        href: './matr%C3%ACcula.html'
    },
    horarios: {
        category: 'Académico',
        title: 'Horarios Escolares',
        description: 'Solicita el horario que corresponde al grado y sección del estudiante o consulta los horarios de atención a las familias.',
        requirements: ['Indica el grado y la sección del estudiante', 'Menciona el turno, si lo conoces', 'Confirma con el colegio que el horario esté actualizado'],
        action: 'Ver cómo consultar',
        href: './horarios.html'
    },
    materiales: {
        category: 'Académico',
        title: 'Material Educativo',
        description: 'Consulta cómo ubicar textos, guías de trabajo y otros recursos de aprendizaje para el estudiante.',
        requirements: ['Indica el grado y el área o curso', 'Especifica si buscas un texto, guía o material de recuperación', 'Confirma con el docente cómo acceder al recurso'],
        action: 'Ver cómo acceder',
        href: './material.html'
    },
    convivencia: {
        category: 'Bienestar',
        title: 'Convivencia Escolar',
        description: 'Conoce cómo pedir orientación para una situación relacionada con el bienestar y la convivencia en la comunidad educativa.',
        requirements: ['Comunícate con el tutor o el área correspondiente', 'Indica el grado y sección del estudiante', 'Describe brevemente qué orientación necesitas'],
        action: 'Ver orientación',
        href: './convivencia.html'
    },
    comites: {
        category: 'Institucional',
        title: 'Comités y Reglamento',
        description: 'Conoce qué documentos puedes solicitar sobre los comités, los acuerdos de convivencia y las normas institucionales.',
        requirements: ['Indica qué documento o comité necesitas consultar', 'Solicita la versión vigente del reglamento o los acuerdos', 'Confirma con la institución dónde se encuentra disponible'],
        action: 'Ver información',
        href: './comit%C3%A8s.html'
    },
    especialidades: {
        category: 'Académico',
        title: 'Especialidades Técnicas',
        description: 'Conoce las especialidades técnicas disponibles en nuestra institución.',
        specialties: [
            { name: 'Construcción civil', image: 'Construcción Civil.png' },
            { name: 'Diseño gráfico publicitario', image: 'Diseño Gráfico Publicitario.png' },
            { name: 'Electrónica básica e industrial', image: 'Electronica Básica e Industrial.png' },
            { name: 'Industria del vestido', image: 'Industria del Vestido.png' },
            { name: 'Cuero y calzado', image: 'Cuero y Calzado.png' },
            { name: 'Electricidad', image: 'Electricidad.png' },
            { name: 'Computación e informática', image: 'Computación e Informatica.png' },
            { name: 'Mecánica automotriz', image: 'Mecánica Automotriz.png' },
            { name: 'Cocina y repostería', image: 'Cocina y Repostería.png' },
            { name: 'Estética personal', image: 'Estética Personal.png' },
            { name: 'Construcciones metálicas', image: 'Construcciones Metálicas.png' },
            { name: 'Ebanistería', image: 'Ebanistería.png' },
            { name: 'Artesanía mixta', image: 'Artesanía Mixta.png' }
        ],
        action: 'Cotizar',
        href: './contacto.html'
    },
    directorio: {
        category: 'Institucional',
        title: 'Directorio y Galería',
        description: 'Encuentra los canales de contacto del colegio y descubre momentos de nuestra comunidad educativa.',
        requirements: ['Directorio institucional', 'Galería de actividades escolares'],
        action: 'Explorar Directorio',
        href: './directorio.html',
        secondaryAction: 'Ver Galería',
        secondaryHref: './galeria.html'
    }
};

const penPerUsd = 3.75;
const cards = [...document.querySelectorAll('.service-card')];
const shouldReduceMotion = () => document.body.classList.contains('a11y-reduced-motion')
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reduceCardMotion = shouldReduceMotion();

cards.forEach((card, index) => {
    card.dataset.cardReveal = '';
    card.style.setProperty('--card-reveal-delay', `${index * 100}ms`);
});

if (reduceCardMotion || !('IntersectionObserver' in window)) {
    cards.forEach((card) => card.classList.add('is-visible'));
} else {
    const cardRevealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

    cards.forEach((card) => cardRevealObserver.observe(card));
}
const searchInput = document.querySelector('#service-search');
const filterButtons = [...document.querySelectorAll('.filter-pill')];
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const dialog = document.querySelector('#service-dialog');
const specialtyCarousel = document.querySelector('#specialty-carousel');
const specialtyTrack = document.querySelector('#specialty-track');
const specialtyCurrency = document.querySelector('#specialty-currency');
const requirementsTitle = document.querySelector('#requirements-title');
const videoPanel = document.querySelector('#video-panel');
const videoPanelToggle = document.querySelector('#video-panel-toggle');
const videoPanelContent = document.querySelector('#video-panel-content');
const videoPanelClose = document.querySelector('.video-panel-close');
let selectedCategory = 'Todos';
let lastFocusedElement;
let videoPanelPinned = false;
let videoPanelPointerInside = false;

const normalize = (value) => value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')
    .trim();

function formatSpecialtyPrice() {
    const locale = window.siteIntlLocale || 'es-PE';
    const currency = specialtyCurrency.value;
    const isUsd = currency === 'USD';
    const formatter = new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        minimumFractionDigits: isUsd ? 2 : 0,
        maximumFractionDigits: 2
    });
    const minimum = isUsd ? 10 / penPerUsd : 10;
    const maximum = isUsd ? 15 / penPerUsd : 15;
    const label = locale === 'en-US' ? 'Estimated cost' : 'Costo referencial';
    return `${label}: ${formatter.format(minimum)}–${formatter.format(maximum)}`;
}

function updateSpecialtyPrices() {
    document.querySelectorAll('.specialty-price').forEach((price) => {
        price.textContent = formatSpecialtyPrice();
    });
}

function updateResults() {
    const query = normalize(searchInput.value);
    let visibleCount = 0;

    cards.forEach((card) => {
        const matchesCategory = selectedCategory === 'Todos' || card.dataset.category === selectedCategory;
        const searchableText = normalize(`${card.dataset.category} ${card.dataset.search} ${card.textContent}`);
        const matchesQuery = !query || searchableText.includes(query);
        const isVisible = matchesCategory && matchesQuery;
        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
    });

    resultCount.textContent = new Intl.NumberFormat(window.siteIntlLocale || 'es-PE').format(visibleCount);
    emptyState.hidden = visibleCount > 0;
}

function showService(serviceId, trigger) {
    const service = serviceDetails[serviceId];
    if (!service) return;

    lastFocusedElement = trigger;
    const hasSpecialties = Boolean(service.specialties);
    dialog.classList.toggle('is-specialties', hasSpecialties);
    specialtyCarousel.hidden = !hasSpecialties;
    requirementsTitle.hidden = hasSpecialties;
    document.querySelector('#dialog-requirements').hidden = hasSpecialties;
    document.querySelector('#dialog-category').textContent = service.category;
    document.querySelector('#dialog-title').textContent = service.title;
    document.querySelector('#dialog-description').textContent = service.description;

    const requirementList = document.querySelector('#dialog-requirements');
    requirementList.replaceChildren(...(service.requirements || []).map((requirement) => {
        const item = document.createElement('li');
        item.textContent = requirement;
        return item;
    }));
    if (hasSpecialties) {
        specialtyTrack.replaceChildren(...service.specialties.map(({ name, image }, index) => {
            const card = document.createElement('article');
            card.className = 'specialty-card';
            card.style.setProperty('--card-index', String(index % 3));
            const imageElement = document.createElement('img');
            imageElement.className = 'specialty-image';
            imageElement.src = `../media/images/${encodeURIComponent(image)}`;
            imageElement.alt = '';
            imageElement.setAttribute('aria-hidden', 'true');
            const number = document.createElement('span');
            number.className = 'specialty-number';
            number.textContent = String(index + 1).padStart(2, '0');
            const title = document.createElement('h4');
            title.textContent = name;
            const price = document.createElement('p');
            price.className = 'specialty-price';
            price.textContent = formatSpecialtyPrice();
            card.append(imageElement, number, title, price);
            return card;
        }));
    }

    const action = document.querySelector('#dialog-action');
    action.href = service.href;
    action.textContent = `${service.action} →`;
    action.setAttribute('aria-label', service.action);

    const previousSecondaryAction = dialog.querySelector('.dialog-secondary-action');
    if (previousSecondaryAction) previousSecondaryAction.remove();
    if (service.secondaryAction && service.secondaryHref) {
        const secondaryAction = document.createElement('a');
        secondaryAction.className = 'dialog-action dialog-secondary-action';
        secondaryAction.href = service.secondaryHref;
        secondaryAction.textContent = `${service.secondaryAction} →`;
        dialog.append(secondaryAction);
    }

    dialog.showModal();
    document.querySelector('.dialog-close').focus();
}

specialtyCurrency.addEventListener('change', updateSpecialtyPrices);

function setVideoPanelOpen(isOpen) {
    videoPanel.classList.toggle('abierto', isOpen);
    videoPanelToggle.setAttribute('aria-expanded', String(isOpen));
    videoPanelContent.setAttribute('aria-hidden', String(!isOpen));
    videoPanelContent.inert = !isOpen;
}

videoPanel.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    videoPanelPointerInside = true;
    if (!videoPanelPinned) setVideoPanelOpen(true);
});

videoPanel.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    videoPanelPointerInside = false;
    if (!videoPanelPinned && !videoPanel.contains(document.activeElement)) {
        setVideoPanelOpen(false);
    }
});

videoPanelToggle.addEventListener('click', () => {
    videoPanelPinned = !videoPanelPinned;
    setVideoPanelOpen(videoPanelPinned);
});

videoPanelClose.addEventListener('click', () => {
    videoPanelPinned = false;
    setVideoPanelOpen(false);
    videoPanelToggle.focus();
});

videoPanel.addEventListener('focusout', () => {
    window.setTimeout(() => {
        if (!videoPanelPinned && !videoPanelPointerInside && !videoPanel.contains(document.activeElement)) {
            setVideoPanelOpen(false);
        }
    }, 0);
});

searchInput.addEventListener('input', updateResults);

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        selectedCategory = button.dataset.category;
        filterButtons.forEach((filter) => {
            const isActive = filter === button;
            filter.classList.toggle('is-active', isActive);
            filter.setAttribute('aria-pressed', String(isActive));
        });
        updateResults();
    });
});

cards.forEach((card) => {
    const action = card.querySelector('.card-action');
    action.setAttribute('aria-label', `Ver información sobre ${serviceDetails[action.dataset.service].title}`);
    action.addEventListener('click', (event) => {
        showService(event.currentTarget.dataset.service, event.currentTarget);
    });
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
    if (lastFocusedElement) lastFocusedElement.focus();
});

document.querySelector('#clear-filters').addEventListener('click', () => {
    searchInput.value = '';
    selectedCategory = 'Todos';
    filterButtons.forEach((button) => {
        const isActive = button.dataset.category === selectedCategory;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });
    updateResults();
    searchInput.focus();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dialog.open) {
        event.preventDefault();
        dialog.close();
        return;
    }
    if (event.key === 'Escape' && videoPanel.classList.contains('abierto')) {
        event.preventDefault();
        videoPanelPinned = false;
        videoPanelPointerInside = false;
        setVideoPanelOpen(false);
        videoPanelToggle.focus();
        return;
    }
    if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) && !dialog.open) {
        event.preventDefault();
        searchInput.focus();
    }
});

window.addEventListener('site-language-change', () => {
    updateResults();
    updateSpecialtyPrices();
});
updateResults();
