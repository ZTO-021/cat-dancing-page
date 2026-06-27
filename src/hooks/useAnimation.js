import { useCallback, useState } from "react";

/**
 * 고양이 댄싱 애니메이션 상태를 관리하는 커스텀 훅.
 * - isDancing: 현재 춤추는 중인지 여부
 * - speed: 애니메이션 재생 속도 배율 (0.5 ~ 2)
 */
export function useAnimation(initial = true) {
  const [isDancing, setIsDancing] = useState(initial);
  const [speed, setSpeed] = useState(1);

  const toggle = useCallback(() => setIsDancing((prev) => !prev), []);
  const start = useCallback(() => setIsDancing(true), []);
  const stop = useCallback(() => setIsDancing(false), []);

  // 슬라이더 값(배속)에 따른 애니메이션 duration 계산
  const duration = `${(1.2 / speed).toFixed(2)}s`;

  return { isDancing, toggle, start, stop, speed, setSpeed, duration };
}
