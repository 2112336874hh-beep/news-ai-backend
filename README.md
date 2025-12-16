# NewsAI 요약 서비스

프론트엔드와 백엔드를 분리한 AI 뉴스 요약 프로젝트입니다.
백엔드는 프론트엔드 연동을 고려하여 REST API 형태로 구현되었습니다.

---

## Backend 실행 방법

```bash
cd backend
npm install
npm run dev
```

서버 실행 주소:
http://localhost:4000

---

## API 명세

### GET /api/news/latest

최신 뉴스 요약 목록을 반환합니다.

**Response 예시**
```json
[
  {
    "id": "unique_id_123",
    "title": "기사 제목입니다",
    "press": "OO일보",
    "time": "2024-01-01 12:00",
    "summary": "AI가 요약한 내용...",
    "keywords": ["AI", "뉴스"],
    "originalUrl": "https://example.com/news/123"
  }
]
```