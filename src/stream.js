const params = new URLSearchParams(window.location.search);

const parseRole = (value) => {
    if (!value) return 0;
    const normalized = value.trim().toLowerCase();
    if (normalized === '1' || normalized === 'tank') return TANK;
    if (normalized === '2' || normalized === 'dps' || normalized === 'damage') return DPS;
    if (normalized === '3' || normalized === 'support' || normalized === 'healer') return SUPPORT;
    return 0;
};

const showFilter = ['true', '1', 'yes'].includes((params.get('filter') || '').trim().toLowerCase());
let currentRoleFilter = parseRole(params.get('role'));
const spinDurationMs = Math.max(300, parseInt(params.get('duration'), 10) || 1500);
const hideAfterMs = parseInt(params.get('hideAfter'), 10) || 0;
const excludedSet = new Set(
    (params.get('exclude') || '')
        .split(',')
        .map(s => s.trim().toLowerCase())
        .filter(Boolean)
);

const getValidHeroes = (role) => {
    return heroes.filter(hero => {
        const matchesRole = role === 0 || hero.type === role;
        const isExcluded = excludedSet.has(hero.portrait.toLowerCase()) || excludedSet.has(hero.name.toLowerCase());
        return matchesRole && !isExcluded;
    });
};

let validHeroes = getValidHeroes(currentRoleFilter);

const preloadedImages = {};
heroes.forEach(hero => {
    const img = new Image();
    img.src = `portraits/${hero.portrait}.png`;
    preloadedImages[hero.portrait] = img.src;
});

let spinTimeoutId;
let stopTimeoutId;
let hideTimeoutId;
let isSpinning = false;
let isStopping = false;
let currentDelay = 50;
let lastHeroIndex = -1;

const selectHero = () => {
    if (validHeroes.length === 0) return;

    let randomIndex = Math.floor(Math.random() * validHeroes.length);
    if (validHeroes.length > 1 && randomIndex === lastHeroIndex) {
        randomIndex = (randomIndex + 1) % validHeroes.length;
    }
    lastHeroIndex = randomIndex;

    const hero = validHeroes[randomIndex];
    const heroName = document.getElementById('hero-name');
    const heroPortrait = document.getElementById('hero-portrait');
    const portraitBorder = document.getElementById('portrait-border');

    heroName.textContent = hero.name;
    heroPortrait.src = preloadedImages[hero.portrait];
    portraitBorder.classList.add('border-orange-600/50');
};

const setFinalStyles = () => {
    const nameContainer = document.getElementById('hero-name-container');
    const nameSpan = document.getElementById('hero-name');
    const portraitBorder = document.getElementById('portrait-border');

    nameContainer.classList.remove('bg-black/60');
    nameContainer.classList.add('bg-orange-600', 'rounded-xl', 'shadow-lg', 'transform', 'scale-110');

    nameSpan.classList.remove('text-orange-400', 'text-gray-400');
    nameSpan.classList.add('text-white');

    portraitBorder.classList.remove('border-transparent', 'border-orange-600/50');
    portraitBorder.classList.add('border-orange-600', 'ring-4', 'ring-orange-600/40');
};

const clearFinalStyles = () => {
    const wrapper = document.getElementById('stream-wrapper');
    const nameContainer = document.getElementById('hero-name-container');
    const nameSpan = document.getElementById('hero-name');
    const portraitBorder = document.getElementById('portrait-border');

    wrapper.classList.remove('opacity-0');
    wrapper.classList.add('opacity-100');

    nameContainer.classList.remove('bg-orange-600', 'shadow-lg', 'transform', 'scale-110');
    nameContainer.classList.add('bg-black/60', 'rounded-xl');

    nameSpan.classList.remove('text-white', 'text-gray-400');
    nameSpan.classList.add('text-orange-400');

    portraitBorder.classList.remove('border-orange-600', 'ring-4', 'ring-orange-600/40');
    portraitBorder.classList.add('border-transparent');
};

const spin = () => {
    selectHero();

    if (isStopping) {
        currentDelay *= 1.15;

        if (currentDelay > 600) {
            isSpinning = false;
            isStopping = false;
            setFinalStyles();

            if (hideAfterMs > 0) {
                hideTimeoutId = setTimeout(() => {
                    const wrapper = document.getElementById('stream-wrapper');
                    wrapper.classList.remove('opacity-100');
                    wrapper.classList.add('opacity-0');
                }, hideAfterMs);
            }
            return;
        }
    }

    spinTimeoutId = setTimeout(spin, currentDelay);
};

const startRoulette = () => {
    validHeroes = getValidHeroes(currentRoleFilter);
    if (validHeroes.length === 0) return;

    clearTimeout(spinTimeoutId);
    clearTimeout(stopTimeoutId);
    clearTimeout(hideTimeoutId);

    isSpinning = true;
    isStopping = false;
    currentDelay = 50;
    lastHeroIndex = -1;

    clearFinalStyles();
    spin();

    stopTimeoutId = setTimeout(() => {
        isStopping = true;
    }, spinDurationMs);
};

const showRoleFilter = () => {
    clearTimeout(spinTimeoutId);
    clearTimeout(stopTimeoutId);
    clearTimeout(hideTimeoutId);
    isSpinning = false;
    isStopping = false;

    document.getElementById('stream-wrapper').classList.add('hidden');
    document.getElementById('role-filter-wrapper').classList.remove('hidden');
};

document.addEventListener('DOMContentLoaded', () => {
    const roleFilterWrapper = document.getElementById('role-filter-wrapper');
    const streamWrapper = document.getElementById('stream-wrapper');

    document.querySelectorAll('.stream-role-btn').forEach(btn => {
        btn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            currentRoleFilter = parseInt(ev.currentTarget.dataset.typeid, 10);
            roleFilterWrapper.classList.add('hidden');
            streamWrapper.classList.remove('hidden');
            startRoulette();
        });
    });

    if (showFilter) {
        showRoleFilter();
    } else {
        startRoulette();
    }

    // Al hacer clic una vez detenida: vuelve al filtro (si filter=true) o relanza directamente
    document.body.addEventListener('click', () => {
        if (isSpinning || !roleFilterWrapper.classList.contains('hidden')) return;

        if (showFilter) {
            showRoleFilter();
        } else {
            startRoulette();
        }
    });
});
