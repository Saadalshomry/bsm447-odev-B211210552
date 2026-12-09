export interface MedalBadge {
  label: string;
  bg: string;
  text: string;
}

export function getMedalBadge(position: string, detailed = false): MedalBadge | null {
  if (position === '1') {
    return {
      label: detailed ? '1. Sıra · Altın' : 'Altın',
      bg: '#D4AF37',
      text: '#1A1A1A',
    };
  }
  if (position === '2') {
    return {
      label: detailed ? '2. Sıra · Gümüş' : 'Gümüş',
      bg: '#C0C0C0',
      text: '#1A1A1A',
    };
  }
  if (position === '3') {
    return {
      label: detailed ? '3. Sıra · Bronz' : 'Bronz',
      bg: '#CD7F32',
      text: '#FFFFFF',
    };
  }
  return null;
}

export function formatPointsDiff(
  points: string,
  leaderPoints: number,
  mode: 'list' | 'detail' = 'list'
): string {
  const diff = Number(points) - leaderPoints;
  if (diff === 0) {
    return mode === 'detail' ? 'Lider (0)' : 'Lider';
  }
  return mode === 'detail' ? `${diff}` : `${diff} puan`;
}