import type { Sticker, Group } from '@/types'

interface CountryDef {
  name: string
  flagCode: string
  group: Group
}

export const COUNTRIES: Record<string, CountryDef> = {
  ALG: { name: 'Algeria',                    flagCode: 'dz', group: 'A' },
  ARG: { name: 'Argentina',                  flagCode: 'ar', group: 'C' },
  AUS: { name: 'Australia',                  flagCode: 'au', group: 'D' },
  AUT: { name: 'Austria',                    flagCode: 'at', group: 'F' },
  BEL: { name: 'Belgium',                    flagCode: 'be', group: 'F' },
  BIH: { name: 'Bosnia and Herzegovina',     flagCode: 'ba', group: 'G' },
  BRA: { name: 'Brazil',                     flagCode: 'br', group: 'G' },
  CAN: { name: 'Canada',                     flagCode: 'ca', group: 'F' },
  CIV: { name: 'Ivory Coast',                flagCode: 'ci', group: 'A' },
  COD: { name: 'DR Congo',                   flagCode: 'cd', group: 'H' },
  COL: { name: 'Colombia',                   flagCode: 'co', group: 'B' },
  CPV: { name: 'Cape Verde',                 flagCode: 'cv', group: 'A' },
  CRO: { name: 'Croatia',                    flagCode: 'hr', group: 'F' },
  CUW: { name: 'Curaçao',                    flagCode: 'cw', group: 'E' },
  CZE: { name: 'Czech Republic',             flagCode: 'cz', group: 'E' },
  ECU: { name: 'Ecuador',                    flagCode: 'ec', group: 'A' },
  EGY: { name: 'Egypt',                      flagCode: 'eg', group: 'D' },
  ENG: { name: 'England',                    flagCode: 'gb-eng', group: 'B' },
  ESP: { name: 'Spain',                      flagCode: 'es', group: 'E' },
  FRA: { name: 'France',                     flagCode: 'fr', group: 'D' },
  GER: { name: 'Germany',                    flagCode: 'de', group: 'E' },
  GHA: { name: 'Ghana',                      flagCode: 'gh', group: 'H' },
  HAI: { name: 'Haiti',                      flagCode: 'ht', group: 'B' },
  IRN: { name: 'Iran',                       flagCode: 'ir', group: 'B' },
  IRQ: { name: 'Iraq',                       flagCode: 'iq', group: 'A' },
  JOR: { name: 'Jordan',                     flagCode: 'jo', group: 'C' },
  JPN: { name: 'Japan',                      flagCode: 'jp', group: 'E' },
  KOR: { name: 'South Korea',                flagCode: 'kr', group: 'H' },
  KSA: { name: 'Saudi Arabia',               flagCode: 'sa', group: 'C' },
  MAR: { name: 'Morocco',                    flagCode: 'ma', group: 'F' },
  MEX: { name: 'Mexico',                     flagCode: 'mx', group: 'C' },
  NED: { name: 'Netherlands',                flagCode: 'nl', group: 'A' },
  NOR: { name: 'Norway',                     flagCode: 'no', group: 'G' },
  NZL: { name: 'New Zealand',                flagCode: 'nz', group: 'D' },
  PAN: { name: 'Panama',                     flagCode: 'pa', group: 'G' },
  PAR: { name: 'Paraguay',                   flagCode: 'py', group: 'G' },
  POR: { name: 'Portugal',                   flagCode: 'pt', group: 'H' },
  QAT: { name: 'Qatar',                      flagCode: 'qa', group: 'A' },
  RSA: { name: 'South Africa',               flagCode: 'za', group: 'B' },
  SCO: { name: 'Scotland',                   flagCode: 'gb-sct', group: 'F' },
  SEN: { name: 'Senegal',                    flagCode: 'sn', group: 'A' },
  SUI: { name: 'Switzerland',                flagCode: 'ch', group: 'G' },
  SWE: { name: 'Sweden',                     flagCode: 'se', group: 'E' },
  TUN: { name: 'Tunisia',                    flagCode: 'tn', group: 'D' },
  TUR: { name: 'Turkey',                     flagCode: 'tr', group: 'G' },
  URU: { name: 'Uruguay',                    flagCode: 'uy', group: 'H' },
  USA: { name: 'USA',                        flagCode: 'us', group: 'B' },
  UZB: { name: 'Uzbekistan',                 flagCode: 'uz', group: 'C' },
}

const SPECIALS: { id: string; label: string }[] = [
  { id: 'PANINI', label: 'Panini' },
  ...Array.from({ length: 19 }, (_, i) => ({ id: `FWC${i + 1}`, label: `FWC ${i + 1}` })),
  ...Array.from({ length: 18 }, (_, i) => ({ id: `FW${i + 1}`,  label: `FW ${i + 1}` })),
]

export function generateAlbum(): Record<string, Sticker> {
  const album: Record<string, Sticker> = {}

  // Specials
  for (const s of SPECIALS) {
    album[s.id] = {
      id: s.id,
      code: s.id,
      country: 'Special',
      countryCode: 'SPEC',
      flagCode: '',
      group: 'Special',
      status: 'missing',
      duplicateCount: 0,
    }
  }

  // National teams
  for (const [code, def] of Object.entries(COUNTRIES)) {
    for (let n = 1; n <= 20; n++) {
      const id = `${code}${n}`
      album[id] = {
        id,
        code: id,
        country: def.name,
        countryCode: code,
        flagCode: def.flagCode,
        group: def.group,
        status: 'missing',
        duplicateCount: 0,
      }
    }
  }

  return album
}

export const ALBUM_TOTAL =
  SPECIALS.length + Object.keys(COUNTRIES).length * 20
