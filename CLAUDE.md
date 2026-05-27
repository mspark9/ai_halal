# FarmHalal AI

> 상태: **구현 시작 전**. 실제 디렉토리·파일 아직 없음. Phase 1 Week 1부터 아래 구조대로 생성.
> 상세 일정·시드·API 명세·초기 셋업 명령은 `FarmHalal_AI_구현_로드맵.md`. 본 문서는 **개발 규칙**만.

---

## Project Overview

라벨 사진 1장 + 회사 정보 → **할랄 진출 의사결정 5종**을 30초 내 제시.

| 우선순위 | 기능 | 구현 형태 |
|:---:|---|---|
| **P0** | 멀티모달 성분 진단 + 한국산 대체재 | GPT-4V + pgvector |
| **P0** | 4대 인증기관(KMF/KHA/KOHAS/IHCC) 견적 비교 | XGBoost 회귀 |
| **P1** | 정부 지원사업 매칭 (실부담 산출) | 룰 기반 |
| **P2** | 농가↔식품기업 매칭 + 영농조합 공동인증 | 시드 데이터 데모 |
| **P3** | KATI/TRASS 기반 ROI 예측 | Prophet, "참고값" 표기 |

**제출 2026-06-30 23:59** — P0 데모 사수 최우선. 일정 압박 시 P3부터 축소.

---

## Tech Stack

- **Frontend**: Next.js 14 (App Router, React 18) + TypeScript + Mantine v7 + Tabler Icons
- **Data fetching**: TanStack Query + axios
- **Forms / Charts**: `@mantine/form`, `@mantine/charts`
- **Backend**: Python 3.11 + FastAPI + SQLAlchemy 2.x (async) + Alembic + pydantic-settings
- **Python pkg mgr**: **uv** (`pyproject.toml` + `uv.lock`)
- **Database**: PostgreSQL 16 + **pgvector**
- **AI**: OpenAI `gpt-4o` (vision) + `text-embedding-3-small`. 모델 ID는 env로만 참조
- **OCR fallback**: Tesseract (GPT-4V 실패 시에만)
- **ML**: scikit-learn / XGBoost (회귀), Prophet (시계열)
- **Hosting**: Vercel(FE) + Railway/Fly.io(BE) + Supabase/Neon(DB)
- **Auth**: Supabase Auth (Magic Link 또는 Google OAuth)
- **Payment**: Stripe (Test mode로 출품, 실결제 안 받음)
- **Local dev**: `docker-compose` (Postgres + Backend). FE는 `npm run dev`

**도입 금지**: Tailwind, SWR(TanStack과 혼용), 차트 라이브러리 추가, LightGBM 등 ML 추가, FE 도커화, **React Native·Flutter 등 네이티브 앱 프레임워크**(React 자체는 Next.js 토대로 당연히 사용).

**최소 구현 (출품용 완성도)** — 차별점 아님. P0~P3 시간 빼앗기지 않도록 형식 최소화:
- **로그인**: Supabase Magic Link 단일 버튼. 자체 비밀번호·회원가입 폼 만들지 않음. 비로그인 상태에서도 분석 흐름은 작동 (결과 저장 시점에만 로그인 유도).
- **결제**: 견적/리드 매칭 화면에 결제 진입 UI 1장 + Stripe Checkout (Test mode). 실제 청구 X, 출품 시 "데모 결제" 안내 노출.
- **관리자**: 시드 데이터(성분·인증기관·지원사업·농가) 조회/편집 페이지 1세트. `role=admin` 단순 체크 (RBAC 풀구현 X).

---

## Folder Structure

```
farmhalal-ai/
├── frontend/      # Next.js 14 — src/{app, components, lib, providers}
├── backend/       # FastAPI
│   └── app/
│       ├── api/v1/    # 라우터 — 얇게 (검증 + core 호출 + 응답 변환만)
│       ├── core/      # 비즈니스 로직 (halal/, quote/, support/, farmer/, roi/)
│       ├── data/      # 공공데이터 클라이언트 (mafra, nongsaro, kati, kadx, ces)
│       ├── db/        # SQLAlchemy 모델
│       ├── schemas/   # Pydantic I/O
│       ├── services/  # openai, embedding, email
│       └── utils/
└── FarmHalal_AI_구현_로드맵.md   # 일정 단일 출처
```

**규칙**
- 신규 기능: `core/<domain>/` → `schemas/` → `api/v1/` 순서로 추가.
- 공공데이터 호출은 반드시 `app/data/*_client.py` 경유. 라우터·`core/`에서 외부 URL 직접 호출 금지.
- FE에서 백엔드 호출은 `lib/api/*.ts` 함수로 캡슐화. 컴포넌트에서 `fetch`/`axios` 직접 사용 금지.

---

## Dev Commands

```bash
# Backend (cd backend) — 모든 명령 uv run 경유
uv sync                                          # 락파일 기준 의존성 설치
uv add <pkg>      # 런타임  /  uv add --dev <pkg>  # 개발 도구
uv run alembic upgrade head                      # 마이그레이션
uv run alembic revision --autogenerate -m "msg"
uv run python scripts/<script>.py                # seed_db / build_embeddings / train_quote_model
uv run pytest
uv run uvicorn app.main:app --reload             # 도커 없이 단독 실행

# Frontend (cd frontend)
npm run dev / lint / build

# Stack
docker compose up -d db backend
```

환경 변수 추가 시 `.env.example`도 동시 갱신. 실제 `.env`는 절대 커밋 금지.

---

## Conventions

### 코드
- **언어**: 코드·식별자 영어, 사용자 노출 텍스트 한국어.
- **타입 분리**: SQLAlchemy 모델(`app/db/models/`)과 Pydantic I/O(`app/schemas/`) 혼용 금지. ORM 객체를 라우터에서 그대로 반환하지 말 것.
- **비동기 일관**: BE는 `async def` + `AsyncSession`. 동기/비동기 혼용 금지.
- **에러 처리**: 외부 API 호출은 `app/data/` 또는 `app/services/`에서 timeout + 재시도 + 예외 변환. 라우터에서 raw 예외 노출 금지.
- **FE 도메인 타입**은 `src/lib/types.ts`에 집중.

### AI/모델
- **GPT-4V 호출은 `app/services/openai_service.py` 단일 진입점**. 비용·캐싱·재시도를 한 곳에서.
- **이미지 해시 캐싱 필수**. 동일 라벨 재분석 시 재과금되면 안 됨.
- **신뢰도 명시**: 견적·ROI는 단일 숫자 금지. 신뢰구간/범위를 항상 함께 표시.

### 데이터
- **공공데이터 갱신주기**(KATI 월, 팜맵 연, 정부지원 분기)는 `app/data/<source>_client.py` 상단 주석에 명시.
- **시드(`backend/seed/*.json`)는 단일 출처**. 코드에 하드코딩 금지.
- **민감 데이터**(인증기관 협조본 등) 커밋 금지. `seed/private/` + `.gitignore`.

### 인증기관 명칭
코드 식별자는 항상 대문자 약어 `KMF` `KHA` `KOHAS` `IHCC`. 한글 풀네임은 UI 표시용으로만.
