// 입력 파서: 숫자/날짜 공통 검증

export function parseAmount(raw: string): number {
  const v = raw.trim();
  if (!/^\d+$/.test(v)) throw new Error('[ERROR] 금액은 숫자만 입력해주세요.');
  const n = Number(v);
  if (n <= 0) throw new Error('[ERROR] 금액은 1원 이상이어야 합니다.');
  return n;
}

export function parseDate(raw: string): string {
  const v = raw.trim();
  // YYYY-MM-DD 형식만 허용
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) {
    throw new Error('[ERROR] 날짜 형식이 올바르지 않습니다.');
  }
  const d = new Date(v);
  // 2월 30일 등 가짜 날짜 차단
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== v) {
    throw new Error('[ERROR] 존재하지 않는 날짜입니다.');
  }
  return v;
}