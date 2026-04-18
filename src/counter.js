// 카운터 로직을 별도 모듈로 분리 — Parcel이 자동으로 번들링해줌
export function createCounter(initialValue = 0) {
  let count = initialValue;

  return {
    increment() { count += 1; return count; },
    decrement() { count -= 1; return count; },
    reset()     { count = 0;  return count; },
    getValue()  { return count; },
  };
}
