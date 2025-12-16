const express = require("express");
const cors = require("cors");

const app = express();

// CORS 설정 (프론트엔드: http://localhost:5173)
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// 최신 뉴스 mock 데이터
const latestNews = [
  {
    id: "unique_id_123",
    title: "기사 제목입니다",
    press: "OO일보",
    time: "2024-01-01 12:00",
    summary: "AI가 요약한 내용...",
    keywords: ["AI", "뉴스", "속보"],
    originalUrl: "https://example.com/news/123"
  },
  {
    id: "unique_id_124",
    title: "두 번째 기사 제목",
    press: "XX신문",
    time: "2024-01-01 11:30",
    summary: "두 번째 뉴스 요약 내용입니다.",
    keywords: ["기술", "AI"],
    originalUrl: "https://example.com/news/124"
  }
];

/**
 * GET /api/news/latest
 * 최신 뉴스 요약 목록 반환
 */
app.get("/api/news/latest", (req, res) => {
  res.json(latestNews);
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`);
});