export const TANK = 1;
export const DPS = 2;
export const SUPPORT = 3;

export type HeroRole = typeof TANK | typeof DPS | typeof SUPPORT;

export interface Hero {
    name: string;
    type: HeroRole;
    portrait: string;
}

export const heroes: Hero[] = [
    { name: 'Ana', type: SUPPORT, portrait: 'ana' },
    { name: 'Anran', type: DPS, portrait: 'anran' },
    { name: 'Ashe', type: DPS, portrait: 'ashe' },
    { name: 'Baptiste', type: SUPPORT, portrait: 'baptiste' },
    { name: 'Bastion', type: DPS, portrait: 'bastion' },
    { name: 'Brigitte', type: SUPPORT, portrait: 'brigitte' },
    { name: 'Cassidy', type: DPS, portrait: 'cassidy' },
    { name: 'D.MON', type: TANK, portrait: 'dmon' },
    { name: 'D.VA', type: TANK, portrait: 'dva' },
    { name: 'Doctrine', type: SUPPORT, portrait: 'doctrine' },
    { name: 'Domina', type: TANK, portrait: 'domina' },
    { name: 'Doomfist', type: TANK, portrait: 'doomfist' },
    { name: 'Echo', type: DPS, portrait: 'echo' },
    { name: 'Emre', type: DPS, portrait: 'emre' },
    { name: 'Freja', type: DPS, portrait: 'freja' },
    { name: 'Genji', type: DPS, portrait: 'genji' },
    { name: 'Hanzo', type: DPS, portrait: 'hanzo' },
    { name: 'Hazard', type: TANK, portrait: 'hazard' },
    { name: 'Hudson', type: DPS, portrait: 'hudson' },
    { name: 'Illari', type: SUPPORT, portrait: 'illari' },
    { name: 'Jetpack Cat', type: SUPPORT, portrait: 'jetpack-cat' },
    { name: 'Junker Queen', type: TANK, portrait: 'junker-queen' },
    { name: 'Junkrat', type: DPS, portrait: 'junkrat' },
    { name: 'Juno', type: SUPPORT, portrait: 'juno' },
    { name: 'Kiriko', type: SUPPORT, portrait: 'kiriko' },
    { name: 'Lifeweaver', type: SUPPORT, portrait: 'lifeweaver' },
    { name: 'Lucio', type: SUPPORT, portrait: 'lucio' },
    { name: 'Mauga', type: TANK, portrait: 'mauga' },
    { name: 'Mei', type: DPS, portrait: 'mei' },
    { name: 'Mercy', type: SUPPORT, portrait: 'mercy' },
    { name: 'Mizuki', type: SUPPORT, portrait: 'mizuki' },
    { name: 'Moira', type: SUPPORT, portrait: 'moira' },
    { name: 'Orisa', type: TANK, portrait: 'orisa' },
    { name: 'Pharah', type: DPS, portrait: 'pharah' },
    { name: 'Ramattra', type: TANK, portrait: 'ramattra' },
    { name: 'Reaper', type: DPS, portrait: 'reaper' },
    { name: 'Reinhardt', type: TANK, portrait: 'reinhardt' },
    { name: 'Roadhog', type: TANK, portrait: 'roadhog' },
    { name: 'Shion', type: DPS, portrait: 'shion' },
    { name: 'Sierra', type: DPS, portrait: 'sierra' },
    { name: 'Sigma', type: TANK, portrait: 'sigma' },
    { name: 'Sojourn', type: DPS, portrait: 'sojourn' },
    { name: 'Soldado: 76', type: DPS, portrait: 'soldier-76' },
    { name: 'Sombra', type: SUPPORT, portrait: 'sombra' },
    { name: 'Symmetra', type: DPS, portrait: 'symmetra' },
    { name: 'Torbjörn', type: DPS, portrait: 'torbjorn' },
    { name: 'Tracer', type: DPS, portrait: 'tracer' },
    { name: 'Vendetta', type: DPS, portrait: 'vendetta' },
    { name: 'Venture', type: DPS, portrait: 'venture' },
    { name: 'Widowmaker', type: DPS, portrait: 'widowmaker' },
    { name: 'Winston', type: TANK, portrait: 'winston' },
    { name: 'Wrecking Ball', type: TANK, portrait: 'wrecking-ball' },
    { name: 'Wuyang', type: SUPPORT, portrait: 'wuyang' },
    { name: 'Zarya', type: TANK, portrait: 'zarya' },
    { name: 'Zenyatta', type: SUPPORT, portrait: 'zenyatta' },
];
