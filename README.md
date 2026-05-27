# FarmHalal AI

라벨 사진 1장 + 회사 정보로 **할랄 진출 의사결정 5종**(성분 진단·인증 견적·지원사업 매칭·농가 연결·ROI)을 30초 내 제시하는 통합 컨시어지.

> 제11회 농업·농촌 공공데이터+AI 활용 창업경진대회 출품작. 제출 마감 **2026-06-30 23:59**.

## 문서

- 개발 규칙: [`CLAUDE.md`](./CLAUDE.md)
- 구현 일정·API 명세·환경변수: [`FarmHalal_AI_구현_로드맵.md`](./FarmHalal_AI_구현_로드맵.md)

## 로컬 실행

```bash
# DB + Backend (Docker)
docker compose up -d

# Frontend
cd frontend && npm run dev
```

자세한 셋업 절차는 로드맵 **Phase 1 Week 1** 참조.
