# 포켓장부 (pocket-ledger)

가볍게 쓰는 로컬 가계부. 브라우저에서 수입/지출을 기록하면 로컬스토리지에 저장됩니다.

## 기능
- 항목 추가/삭제(유형, 금액, 날짜, 카테고리, 메모)
- 월별 합계(수입/지출/순익)
- 새로고침/재접속 시 데이터 유지(localStorage)

## 기술 스택
- React + TypeScript + Vite
- 테스트: Vitest + React Testing Library
- 코드 품질: ESLint, Prettier

## 빠른 시작
```bash
npm i
npm run dev
# http://localhost:5173