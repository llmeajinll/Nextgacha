import * as s from './capsule.css';

type State = keyof typeof s.state;
const tintOf = (i: number) => s.tint[(i % s.TINT_COUNT) as keyof typeof s.tint];

// 픽셀 캡슐 (8×8). tint는 캐릭터(옵션) 순서
export function CapsuleIcon({ tint = 0, state = 'item', size = 20 }: { tint?: number; state?: State; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 8 8'
      shapeRendering='crispEdges'
      aria-hidden
      className={`${s.icon} ${tintOf(tint)} ${s.state[state]}`}
    >
      <g className={s.top}>
        <rect x='2' y='0' width='4' height='1' />
        <rect x='1' y='1' width='6' height='1' />
        <rect x='0' y='2' width='8' height='2' />
      </g>
      <g className={s.bot}>
        <rect x='0' y='4' width='8' height='2' />
        <rect x='1' y='6' width='6' height='1' />
        <rect x='2' y='7' width='4' height='1' />
      </g>
      <path className={s.line} d='M2 0h4v1H2zM1 1h1v1H1zM6 1h1v1H6zM0 2h1v4H0zM7 2h1v4H7zM1 6h1v1H1zM6 6h1v1H6zM2 7h4v1H2z' />
    </svg>
  );
}

// 1인 한도 5칸: 가진 만큼(owned) → 고른 만큼(picking) → 빈 칸
export function CapsuleGauge({ tint, owned, picking, max = 5 }: { tint: number; owned: number; picking: number; max?: number }) {
  return (
    <span className={s.gauge} aria-hidden>
      {Array.from({ length: max }, (_, k) => (
        <CapsuleIcon key={k} tint={tint} size={10} state={k < owned ? 'owned' : k < owned + picking ? 'picking' : 'empty'} />
      ))}
    </span>
  );
}

export function CapsuleDot({ tint, small }: { tint: number; small?: boolean }) {
  return <span aria-hidden className={`${s.dot} ${small ? s.dotS : ''} ${tintOf(tint)}`} />;
}
