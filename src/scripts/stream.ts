import { TANK, DPS, SUPPORT, heroes, type Hero } from '../data/heroes';

interface DockCommand {
    type: 'spin' | 'hide' | 'show';
    role?: number | string;
    id?: string;
}

const params = new URLSearchParams(window.location.search);

const parseRole = (value: string | null): number => {
    if (!value) return 0;
    const normalized = value.trim().toLowerCase();
    if (normalized === '1' || normalized === 'tank') return TANK;
    if (normalized === '2' || normalized === 'dps' || normalized === 'damage') return DPS;
    if (normalized === '3' || normalized === 'support' || normalized === 'healer') return SUPPORT;
    return 0;
};

const showFilter = ['true', '1', 'yes'].includes((params.get('filter') || '').trim().toLowerCase());
const dockMode = ['true', '1', 'yes'].includes((params.get('dock') || '').trim().toLowerCase());
let currentRoleFilter = parseRole(params.get('role'));
const spinDurationMs = Math.max(300, parseInt(params.get('duration') || '', 10) || 1500);
const hideAfterMs = parseInt(params.get('hideAfter') || '', 10) || 0;
const excludedSet = new Set(
    (params.get('exclude') || '')
        .split(',')
        .map(s => s.trim().toLowerCase())
        .filter(Boolean)
);

const getValidHeroes = (role: number): Hero[] => {
    return heroes.filter(hero => {
        const matchesRole = role === 0 || hero.type === role;
        const isExcluded = excludedSet.has(hero.portrait.toLowerCase()) || excludedSet.has(hero.name.toLowerCase());
        return matchesRole && !isExcluded;
    });
};

let validHeroes = getValidHeroes(currentRoleFilter);

const preloadedImages: Record<string, string> = {};
heroes.forEach(hero => {
    const img = new Image();
    img.src = `/portraits/${hero.portrait}.png`;
    preloadedImages[hero.portrait] = img.src;
});

const CHANNEL_NAME = 'ow-roulette-obs';
const STORAGE_CMD_KEY = 'ow-roulette-obs-cmd';
const STORAGE_RES_KEY = 'ow-roulette-obs-result';
const obsChannel = typeof BroadcastChannel !== 'undefined'
    ? new BroadcastChannel(CHANNEL_NAME)
    : null;

let lastCommandId: string | null = null;
let currentHero: Hero | null = null;
let spinTimeoutId: number | undefined;
let stopTimeoutId: number | undefined;
let hideTimeoutId: number | undefined;
let isSpinning = false;
let isStopping = false;
let currentDelay = 50;
let lastHeroIndex = -1;

const publishResult = (hero: Hero | null) => {
    if (!hero) return;
    const msg = {
        type: 'result',
        hero: { name: hero.name, portrait: hero.portrait, type: hero.type },
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
    if (obsChannel) {
        obsChannel.postMessage(msg);
    }
    try {
        localStorage.setItem(STORAGE_RES_KEY, JSON.stringify(msg));
    } catch {
        // Ignore storage errors
    }
};

const selectHero = () => {
    if (validHeroes.length === 0) return;

    let randomIndex = Math.floor(Math.random() * validHeroes.length);
    if (validHeroes.length > 1 && randomIndex === lastHeroIndex) {
        randomIndex = (randomIndex + 1) % validHeroes.length;
    }
    lastHeroIndex = randomIndex;

    const hero = validHeroes[randomIndex];
    currentHero = hero;

    const heroName = document.getElementById('hero-name');
    const heroPortrait = document.getElementById('hero-portrait') as HTMLImageElement | null;
    const portraitBorder = document.getElementById('portrait-border');

    if (heroName) heroName.textContent = hero.name;
    if (heroPortrait) heroPortrait.src = preloadedImages[hero.portrait];
    portraitBorder?.classList.add('border-orange-600/50');
};

const setFinalStyles = () => {
    const nameContainer = document.getElementById('hero-name-container');
    const nameSpan = document.getElementById('hero-name');
    const portraitBorder = document.getElementById('portrait-border');

    nameContainer?.classList.remove('bg-black/60');
    nameContainer?.classList.add('bg-orange-600', 'rounded-xl', 'shadow-lg', 'transform', 'scale-110');

    nameSpan?.classList.remove('text-orange-400', 'text-gray-400');
    nameSpan?.classList.add('text-white');

    portraitBorder?.classList.remove('border-transparent', 'border-orange-600/50');
    portraitBorder?.classList.add('border-orange-600', 'ring-4', 'ring-orange-600/40');
};

const clearFinalStyles = () => {
    const wrapper = document.getElementById('stream-wrapper');
    const nameContainer = document.getElementById('hero-name-container');
    const nameSpan = document.getElementById('hero-name');
    const portraitBorder = document.getElementById('portrait-border');

    wrapper?.classList.remove('hidden', 'opacity-0');
    wrapper?.classList.add('opacity-100');

    nameContainer?.classList.remove('bg-orange-600', 'shadow-lg', 'transform', 'scale-110');
    nameContainer?.classList.add('bg-black/60', 'rounded-xl');

    nameSpan?.classList.remove('text-white', 'text-gray-400');
    nameSpan?.classList.add('text-orange-400');

    portraitBorder?.classList.remove('border-orange-600', 'ring-4', 'ring-orange-600/40');
    portraitBorder?.classList.add('border-transparent');
};

const hideOverlay = () => {
    window.clearTimeout(hideTimeoutId);
    const wrapper = document.getElementById('stream-wrapper');
    wrapper?.classList.remove('opacity-100');
    wrapper?.classList.add('opacity-0');
};

const showOverlay = () => {
    window.clearTimeout(hideTimeoutId);
    const wrapper = document.getElementById('stream-wrapper');
    wrapper?.classList.remove('hidden', 'opacity-0');
    wrapper?.classList.add('opacity-100');
};

const spin = () => {
    selectHero();

    if (isStopping) {
        currentDelay *= 1.15;

        if (currentDelay > 600) {
            isSpinning = false;
            isStopping = false;
            setFinalStyles();
            publishResult(currentHero);

            if (hideAfterMs > 0) {
                hideTimeoutId = window.setTimeout(hideOverlay, hideAfterMs);
            }
            return;
        }
    }

    spinTimeoutId = window.setTimeout(spin, currentDelay);
};

const startRoulette = () => {
    validHeroes = getValidHeroes(currentRoleFilter);
    if (validHeroes.length === 0) return;

    window.clearTimeout(spinTimeoutId);
    window.clearTimeout(stopTimeoutId);
    window.clearTimeout(hideTimeoutId);

    isSpinning = true;
    isStopping = false;
    currentDelay = 50;
    lastHeroIndex = -1;

    document.getElementById('role-filter-wrapper')?.classList.add('hidden');
    clearFinalStyles();
    spin();

    stopTimeoutId = window.setTimeout(() => {
        isStopping = true;
    }, spinDurationMs);
};

const showRoleFilter = () => {
    window.clearTimeout(spinTimeoutId);
    window.clearTimeout(stopTimeoutId);
    window.clearTimeout(hideTimeoutId);
    isSpinning = false;
    isStopping = false;

    document.getElementById('stream-wrapper')?.classList.add('hidden');
    document.getElementById('role-filter-wrapper')?.classList.remove('hidden');
};

const handleDockCommand = (cmd: DockCommand | null) => {
    if (!cmd || !cmd.type) return;
    if (cmd.id && cmd.id === lastCommandId) return;
    lastCommandId = cmd.id || null;

    if (cmd.type === 'spin') {
        currentRoleFilter = typeof cmd.role === 'number' ? cmd.role : parseRole(String(cmd.role || '0'));
        startRoulette();
    } else if (cmd.type === 'hide') {
        hideOverlay();
    } else if (cmd.type === 'show') {
        showOverlay();
    }
};

if (obsChannel) {
    obsChannel.addEventListener('message', (ev) => handleDockCommand(ev.data as DockCommand));
}

window.addEventListener('storage', (ev) => {
    if (ev.key === STORAGE_CMD_KEY && ev.newValue) {
        try {
            handleDockCommand(JSON.parse(ev.newValue) as DockCommand);
        } catch {
            // Ignore malformed JSON
        }
    }
});

const roleFilterWrapper = document.getElementById('role-filter-wrapper');
const streamWrapper = document.getElementById('stream-wrapper');

document.querySelectorAll<HTMLElement>('.stream-role-btn').forEach(btn => {
    btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const target = ev.currentTarget as HTMLElement;
        currentRoleFilter = parseInt(target.dataset.typeid || '0', 10);
        roleFilterWrapper?.classList.add('hidden');
        streamWrapper?.classList.remove('hidden');
        startRoulette();
    });
});

if (dockMode) {
    streamWrapper?.classList.add('opacity-0');
} else if (showFilter) {
    showRoleFilter();
} else {
    startRoulette();
}

document.body.addEventListener('click', () => {
    if (isSpinning || (roleFilterWrapper && !roleFilterWrapper.classList.contains('hidden'))) return;

    if (showFilter) {
        showRoleFilter();
    } else {
        startRoulette();
    }
});
