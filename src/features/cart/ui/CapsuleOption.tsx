'use client';

import { CapsuleGauge, CapsuleIcon, CountBtn } from '@/shared/ui';
import type { capsuleState } from '../lib/capsuleState';
import * as s from './capsulePicker.css';

type Props = ReturnType<typeof capsuleState> & {
  name: string;
  tint: number;
  soldOut: boolean;
  onPick: () => void;
  onDec: () => void;
};

// 캐릭터 목록 한 줄: 캡슐 · 이름 · 한도 게이지 · 상태 배지. 모바일은 고른 줄에 수량 버튼이 붙는다
export default function CapsuleOption({ name, tint, soldOut, owned, picking, left, onPick, onDec }: Props) {
  const badge = soldOut
    ? { text: 'SOLD OUT', tone: 'done' as const }
    : left === 0
      ? { text: picking > 0 ? 'FULL' : 'DONE', tone: picking > 0 ? ('full' as const) : ('done' as const) }
      : picking > 0
        ? { text: `x${picking}`, tone: 'count' as const, webOnly: true }
        : null;
  const label =
    `${name} 담기` + (picking ? `, 현재 ${picking}개` : '') + (owned ? `, 이미 ${owned}개 보유` : '') + `, ${left}개 더 가능`;

  return (
    <li className={`${s.row} ${picking > 0 ? s.rowOn : ''}`}>
      <button type='button' className={s.option} disabled={soldOut || left === 0} onClick={onPick} aria-label={label}>
        <CapsuleIcon tint={tint} />
        <span className={s.optionText}>
          <span>{name}</span>
          {owned + picking > 0 && (
            <span className={s.gaugeRow}>
              <CapsuleGauge tint={tint} owned={owned} picking={picking} />
              {left > 0 && <span className={s.more}>{left}개 더 가능</span>}
            </span>
          )}
        </span>
        {badge && <span className={`${s.badge} ${s.badgeTone[badge.tone]} ${'webOnly' in badge ? s.webOnly : ''}`}>{badge.text}</span>}
      </button>
      {picking > 0 && (
        <span role='group' aria-label={`${name} 수량`} className={s.stepper}>
          <CountBtn type='minus' aria-label={`${name} 하나 빼기`} onClick={onDec} />
          <span className={s.qty} aria-live='polite'>
            {picking}
          </span>
          <CountBtn type='plus' aria-label={`${name} 하나 더하기`} disabled={left === 0} onClick={onPick} />
        </span>
      )}
    </li>
  );
}
