import type { SituationKey } from './cards';

export interface Situation {
  key: SituationKey;
  ko: string;          // 큰 버튼에 표시되는 한국어
  subtitle: string;    // 작은 부제
  question: string;    // Reading 페이지 상단에 표시
}

export const SITUATIONS: Situation[] = [
  {
    key: 'buy',
    ko: '살까 말까',
    subtitle: '#뽐뿌 #일단지르기',
    question: '이거 질러도 될까?',
  },
  {
    key: 'act',
    ko: '할까 말까',
    subtitle: '#에라모르겠다 #고고',
    question: '이거 해도 될까?',
  },
  {
    key: 'relate',
    ko: '만날까 말까',
    subtitle: '#썸타나 #손절각',
    question: '이 사람 계속 만나도 될까?',
  },
];

export function situationByKey(key: string): Situation | undefined {
  return SITUATIONS.find((s) => s.key === key);
}
