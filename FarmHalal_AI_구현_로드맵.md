# FarmHalal AI — 구현 로드맵

---

## 0. 프로젝트 개요

### 0.1 한 줄 정의

라벨 사진 한 장과 회사 정보만으로 **① 비할랄 성분 자동 진단 + 한국산 농가 대체재 추천**, **② 한국 4대 인증기관 비용·기간 동시 비교**, **③ 정부 지원사업 자동 매칭**, **④ 농가-식품기업 연결**, **⑤ 간이 ROI 예측**까지 한 번에 제공하는 통합 할랄 진출 AI 컨시어지.

### 0.2 기능 우선순위

| 우선순위 | 기능 | 구현 형태 |
|:---:|---|---|
| **P0** | 멀티모달 성분 진단 + 한국산 대체재 추천 | 실제 작동 (GPT-4V) |
| **P0** | 4대 인증기관 비용·기간 비교 | 실제 작동 (회귀 모델) |
| **P1** | 정부 지원사업 매칭 | 실제 작동 (룰 기반) |
| **P2** | 농가-식품기업 매칭 | 시드 데이터 기반 데모 |
| **P3** | ROI 예측 | 휴리스틱 기반 참고값 |

### 0.3 기술 스택 (확정)

- **Frontend**: Next.js 14 (App Router) + TypeScript + Mantine v7 + Tabler Icons
- **Backend**: Python 3.11 + FastAPI + SQLAlchemy + Alembic
- **Python 패키지 매니저**: uv (pyproject.toml + uv.lock)
- **Database**: PostgreSQL 16 + pgvector (임베딩 검색)
- **AI**: OpenAI GPT-4V (멀티모달), text-embedding-3-small (임베딩)
- **ML**: scikit-learn / XGBoost (회귀), Prophet (시계열)
- **Hosting**: Vercel (Frontend) + Railway/Fly.io (Backend) + Supabase (DB) 또는 Neon
- **Auth**: Supabase Auth 또는 NextAuth.js
- **Data Fetching**: TanStack Query (React Query)

---

## 1. 폴더 구조

```
farmhalal-ai/
├── README.md
├── docker-compose.yml              # 로컬 개발용 (Postgres + Backend)
├── .gitignore
│
├── frontend/                       # Next.js 14 + TypeScript + Mantine
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.mjs
│   ├── postcss.config.cjs
│   ├── .env.local.example
│   │
│   ├── public/
│   │   ├── logo.svg
│   │   └── images/
│   │
│   └── src/
│       ├── app/                    # App Router
│       │   ├── layout.tsx          # MantineProvider 셋업
│       │   ├── page.tsx            # 랜딩 페이지
│       │   ├── analyze/
│       │   │   ├── page.tsx        # 1단계: 회사·제품 정보 입력
│       │   │   ├── result/
│       │   │   │   └── page.tsx    # 2단계: 진단 결과
│       │   │   ├── quote/
│       │   │   │   └── page.tsx    # 3단계: 견적 비교
│       │   │   └── farmer/
│       │   │       └── page.tsx    # 4단계: 농가 매칭
│       │   ├── farmer/             # 농가 페이지 (페르소나 2)
│       │   │   └── page.tsx
│       │   ├── support/            # 정부 지원사업
│       │   │   └── page.tsx
│       │   └── api/                # Next.js Route Handlers (BFF용)
│       │       └── proxy/
│       │           └── route.ts
│       │
│       ├── components/
│       │   ├── forms/
│       │   │   ├── CompanyForm.tsx
│       │   │   └── LabelDropzone.tsx
│       │   ├── results/
│       │   │   ├── IngredientCard.tsx           # 신호등 카드
│       │   │   ├── AlternativeCard.tsx          # 대체재 추천 카드
│       │   │   ├── QuoteComparisonGrid.tsx      # 4개 기관 견적 비교
│       │   │   ├── SupportMatchList.tsx         # 지원사업 매칭
│       │   │   ├── FarmerMatchCard.tsx          # 농가 매칭 카드
│       │   │   └── ROIChart.tsx                 # ROI 차트
│       │   ├── shared/
│       │   │   ├── Header.tsx
│       │   │   ├── Footer.tsx
│       │   │   ├── CertificationTimeline.tsx    # 진행 단계
│       │   │   └── AnalyzingOverlay.tsx         # 로딩
│       │   └── charts/
│       │       └── CostBarChart.tsx
│       │
│       ├── lib/
│       │   ├── api/
│       │   │   ├── client.ts                    # axios/fetch 래퍼
│       │   │   ├── analyze.ts                   # 진단 API
│       │   │   ├── quote.ts                     # 견적 API
│       │   │   ├── support.ts                   # 지원사업 API
│       │   │   └── farmer.ts                    # 농가 API
│       │   ├── halal/
│       │   │   ├── ingredients.ts               # 클라이언트 사이드 유틸
│       │   │   └── countries.ts
│       │   ├── types.ts                         # 공통 TS 타입
│       │   └── utils.ts
│       │
│       ├── theme.ts                             # Mantine 테마
│       └── providers/
│           └── QueryProvider.tsx                # TanStack Query
│
├── backend/                        # Python FastAPI
│   ├── pyproject.toml              # uv
│   ├── uv.lock
│   ├── Dockerfile
│   ├── .env.example
│   │
│   ├── alembic/                    # DB 마이그레이션
│   │   ├── env.py
│   │   └── versions/
│   │
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                 # FastAPI 엔트리포인트
│   │   ├── config.py               # 환경변수 (pydantic-settings)
│   │   │
│   │   ├── api/                    # 라우터
│   │   │   ├── __init__.py
│   │   │   ├── deps.py             # 공통 의존성
│   │   │   └── v1/
│   │   │       ├── __init__.py
│   │   │       ├── analyze.py      # POST /api/v1/analyze
│   │   │       ├── quote.py        # POST /api/v1/quote
│   │   │       ├── support.py      # GET  /api/v1/support/match
│   │   │       ├── farmer.py       # GET  /api/v1/farmer/match
│   │   │       └── roi.py          # POST /api/v1/roi/predict
│   │   │
│   │   ├── core/                   # 핵심 비즈니스 로직
│   │   │   ├── halal/
│   │   │   │   ├── detector.py     # 멀티모달 진단 (GPT-4V)
│   │   │   │   ├── ingredients_db.py
│   │   │   │   └── alternatives.py # 대체재 매칭
│   │   │   ├── quote/
│   │   │   │   ├── predictor.py    # XGBoost 회귀
│   │   │   │   └── agencies.py     # 4대 인증기관 정보
│   │   │   ├── support/
│   │   │   │   └── matcher.py      # 지원사업 룰 매칭
│   │   │   ├── farmer/
│   │   │   │   └── matcher.py      # 농가 매칭
│   │   │   └── roi/
│   │   │       └── predictor.py    # Prophet 시계열
│   │   │
│   │   ├── data/                   # 공공데이터 연동
│   │   │   ├── mafra_client.py     # 농식품 공공데이터
│   │   │   ├── nongsaro_client.py  # 농사로
│   │   │   ├── kati_client.py      # aT KATI
│   │   │   ├── kadx_client.py      # 농식품 빅데이터 거래소
│   │   │   └── ces_client.py       # 식약처 CES Food DB
│   │   │
│   │   ├── db/                     # 데이터베이스
│   │   │   ├── __init__.py
│   │   │   ├── base.py             # SQLAlchemy Base
│   │   │   ├── session.py
│   │   │   └── models/             # SQLAlchemy 모델
│   │   │       ├── user.py             # Supabase Auth 연동 (auth_uid + role)
│   │   │       ├── company.py
│   │   │       ├── ingredient.py
│   │   │       ├── alternative.py
│   │   │       ├── agency.py
│   │   │       ├── support_program.py
│   │   │       ├── farmer.py
│   │   │       ├── analysis_log.py
│   │   │       └── payment.py          # Stripe Checkout session 기록
│   │   │
│   │   ├── schemas/                # Pydantic 스키마 (API 입출력)
│   │   │   ├── analyze.py
│   │   │   ├── quote.py
│   │   │   ├── support.py
│   │   │   ├── farmer.py
│   │   │   └── roi.py
│   │   │
│   │   ├── services/               # 서비스 레이어
│   │   │   ├── openai_service.py
│   │   │   ├── embedding_service.py
│   │   │   └── email_service.py    # 견적 요청 발송
│   │   │
│   │   └── utils/
│   │       ├── ocr.py              # Tesseract fallback
│   │       └── logger.py
│   │
│   ├── seed/                       # 시드 데이터 (JSON/CSV)
│   │   ├── ingredients.json        # 비할랄 성분 사전 200개
│   │   ├── alternatives.json       # 한국산 대체재 50개
│   │   ├── agencies.json           # 4대 인증기관 정보
│   │   ├── support_programs.json   # 정부 지원사업 데이터
│   │   └── farmers.json            # 시드 농가 50곳
│   │
│   ├── scripts/
│   │   ├── seed_db.py              # 시드 데이터 DB 적재
│   │   ├── train_quote_model.py    # 회귀 모델 학습
│   │   └── build_embeddings.py     # 성분 임베딩 구축
│   │
│   └── tests/
│       ├── conftest.py
│       └── test_*.py
│
├── shared/                         # 공유 자원 (선택)
│   └── docs/                       # API 문서, ERD 등
│
└── docs/
    ├── architecture.md
    ├── api.md
    └── deployment.md
```

---

## 2. 16주 상세 로드맵

### Phase 1: 기반 다지기 (Week 1~3, 04.01 ~ 04.21)

#### Week 1 (04.01 ~ 04.07): 데이터·환경 셋업

**팀 공통**
- [ ] 농식품 공공데이터 OpenAPI 키 신청 (data.mafra.go.kr)
- [ ] 농사로(nongsaro.go.kr) API 키 신청
- [ ] aT KATI(kati.net) API 접근 신청
- [ ] 식약처 CES Food DB 접근 신청
- [ ] 인증기관 협조 요청 이메일 발송 (KMF, KHA, KOHAS, IHCC)
- [ ] OpenAI API 키 발급
- [ ] **Supabase 프로젝트 생성** (DB + Auth 동시 활용). Magic Link 이메일 템플릿 한국어로 작성
- [ ] **Stripe 계정 가입 + Test mode API 키 발급** (사업자 등록·PG 심사 불필요, 출품은 Test mode로)
- [ ] GitHub repo 생성, 브랜치 전략 결정 (main / develop / feature)
- [ ] Notion / Linear 프로젝트 관리 도구 셋업

**Frontend**
- [ ] `frontend/` 디렉토리에 Next.js 14 프로젝트 생성
  ```bash
  npx create-next-app@latest frontend \
    --typescript --eslint --app --src-dir --import-alias "@/*" --no-tailwind
  ```
- [ ] Mantine + 부속 패키지 설치
  ```bash
  npm install @mantine/core @mantine/hooks @mantine/form \
    @mantine/notifications @mantine/dropzone @mantine/dates \
    @mantine/charts recharts dayjs @tabler/icons-react \
    @tanstack/react-query axios zod
  npm install --save-dev postcss postcss-preset-mantine postcss-simple-vars
  ```
- [ ] `postcss.config.cjs` 작성
- [ ] `src/theme.ts` 작성 (halalGreen 컬러팔레트)
- [ ] `src/app/layout.tsx`에 MantineProvider, Notifications 등록
- [ ] Vercel 배포 셋업 (PR마다 프리뷰)

**Backend**
- [ ] `backend/` 디렉토리에 Python 프로젝트 생성 (`uv init --package .`)
- [ ] FastAPI, SQLAlchemy, Alembic, pydantic-settings 설치 (`uv add ...`, dev 도구는 `uv add --dev pytest ruff`)
- [ ] `app/main.py`에 FastAPI 인스턴스 + CORS 설정
- [ ] PostgreSQL 16 (pgvector 포함) 로컬 구동 (`docker-compose.yml`)
- [ ] Alembic 초기 마이그레이션
- [ ] `/health` 엔드포인트 작성, Railway/Fly.io 배포 확인

#### Week 2 (04.08 ~ 04.14): 비할랄 성분 사전 + 시드 데이터

**Backend**
- [ ] `seed/ingredients.json` 200개 비할랄 성분 정리
  - Codex Alimentarius, MUI(인니), JAKIM(말련) 공개 자료 기반
  - 분류: 하람(완전 금지), 마쉬부(의심), 할랄(통과)
  - 한국어 + 영문 명칭, E-넘버, 유래(동물/식물/미생물)
- [ ] `seed/alternatives.json` 50개 한국산 대체재 매핑
  - 예: 돼지 젤라틴 → 한천(천초), 곤약, 펙틴
  - 농사로 DB 작물코드와 연결
- [ ] `seed/agencies.json` 4대 인증기관 기본 정보
  - KMF (한국이슬람교), KHA (한국할랄인증원), KOHAS (할랄협회), IHCC
  - 인증 범위, 평균 비용 구간, 평균 기간
- [ ] `seed/support_programs.json` 정부 지원사업 10개
  - aT 수출바우처, 중기부 해외규격인증획득지원, 식품진흥원 등
  - 자격 요건(매출/업종/진출국)을 룰로 표현
- [ ] `scripts/seed_db.py` 작성 + 실행
- [ ] `scripts/build_embeddings.py` (성분 사전 임베딩 → pgvector)

**Frontend**
- [ ] 랜딩 페이지(`app/page.tsx`) 1차 시안
- [ ] 공통 컴포넌트: `Header`, `Footer`
- [ ] `lib/types.ts` 공통 TypeScript 타입 정의
  - `Company`, `Ingredient`, `Alternative`, `Quote`, `SupportProgram`, `Farmer`

#### Week 3 (04.15 ~ 04.21): API 골격 + 첫 화면 연결

**Backend**
- [ ] DB 모델 작성 (`app/db/models/`)
- [ ] Pydantic 스키마 작성 (`app/schemas/`)
- [ ] API 라우터 골격 (`app/api/v1/`)
  - `POST /api/v1/analyze` (멀티파트: 이미지 + 회사 정보)
  - `POST /api/v1/quote`
  - `GET /api/v1/support/match`
  - `GET /api/v1/farmer/match`
  - `POST /api/v1/roi/predict`
- [ ] 모든 엔드포인트가 mock 응답 반환하도록 임시 구현

**Frontend**
- [ ] `app/analyze/page.tsx` 1단계: 회사 정보 입력 폼 (Mantine Form)
- [ ] `components/forms/CompanyForm.tsx`
- [ ] `components/forms/LabelDropzone.tsx`
- [ ] `lib/api/client.ts` (axios 인스턴스 + 인터셉터)
- [ ] TanStack Query Provider 설정
- [ ] 백엔드 mock 응답으로 1단계 → 2단계 라우팅 동작 확인

---

### Phase 2: P0 핵심 기능 구현 (Week 4~7, 04.22 ~ 05.19)

#### Week 4~5 (04.22 ~ 05.05): 멀티모달 성분 진단 + 대체재 추천

**Backend**
- [ ] `app/core/halal/detector.py` 구현
  - GPT-4V로 라벨 이미지 → 성분 텍스트 추출
  - 추출 실패 시 Tesseract OCR fallback (`app/utils/ocr.py`)
- [ ] `app/core/halal/ingredients_db.py`
  - 정확 매칭 + pgvector 임베딩 유사도 검색
  - 분류 결과 반환: pass / warning / fail
- [ ] `app/core/halal/alternatives.py`
  - 문제 성분 → 한국산 대체재 후보 추천 (3건)
  - 농사로 DB 연계로 작물 정보 + 농가 후보 매핑
- [ ] `POST /api/v1/analyze` 실제 로직 연결
- [ ] 통합 테스트: 라면 봉지 이미지 10개로 검증

**Frontend**
- [ ] `app/analyze/result/page.tsx` 2단계: 진단 결과
- [ ] `components/results/IngredientCard.tsx` (신호등 카드)
- [ ] `components/results/AlternativeCard.tsx` (대체재 카드)
- [ ] `components/shared/AnalyzingOverlay.tsx` (로딩 UX)
- [ ] 이미지 업로드 → 결과 표시까지 종단 흐름 작동

#### Week 6~7 (05.06 ~ 05.19): 4대 인증기관 비용·기간 비교

**Backend**
- [ ] 인증기관 협조 데이터 정제 (가능한 만큼)
- [ ] 공개 사례 + 휴리스틱 기반 학습 데이터 구성 (목표 100~500건)
- [ ] `scripts/train_quote_model.py` XGBoost 회귀 학습
  - Feature: 제품 수, 공정 복잡도, 진출국, 서류 완비도, 매출 규모 등
  - Target: 비용(원), 기간(일)
- [ ] `app/core/quote/predictor.py` 추론 로직
  - 데이터 부족 시 신뢰구간 표시(broad range)
- [ ] `POST /api/v1/quote` 실제 로직 연결
- [ ] 견적 요청 메일 발송 (`app/services/email_service.py`)

**Frontend**
- [ ] `app/analyze/quote/page.tsx` 3단계: 견적 비교
- [ ] `components/results/QuoteComparisonGrid.tsx` (4개 카드)
- [ ] `components/charts/CostBarChart.tsx` (Mantine Charts BarChart)
- [ ] "원클릭 견적 신청" 모달 + 메일 발송 연결

**5월 19일 시점 산출물**
- ✅ 라이브 데모 가능한 핵심 화면 3개 (입력 → 진단 → 견적)
- ✅ 발표용 데모 시나리오 1차 완성

---

### Phase 3: P1·P2 기능 추가 (Week 8~10, 05.20 ~ 06.09)

#### Week 8 (05.20 ~ 05.26): 정부 지원사업 매칭

**Backend**
- [ ] `app/core/support/matcher.py` 룰 엔진
  - 회사 매출/업종/진출국 + 지원사업 자격요건 매칭
  - 실부담 비용 계산 (보조율 반영)
- [ ] `GET /api/v1/support/match` 실제 로직 연결

**Frontend**
- [ ] `app/support/page.tsx` (지원사업 단독 페이지)
- [ ] `components/results/SupportMatchList.tsx`
- [ ] 견적 페이지에 "실부담 비용" 표시 통합

#### Week 9~10 (05.27 ~ 06.09): 농가-식품기업 매칭

**Backend**
- [ ] `seed/farmers.json` 영농조합 50곳 + 작목반 30곳 (공개 정보 수기 정리)
  - 재배 작물, 생산량, 인증 여부(친환경/유기), 위치
- [ ] `app/core/farmer/matcher.py`
  - 대체재 → 해당 작물 재배 농가 자동 표시
  - 위치, 생산량, 인증 여부 가중치
- [ ] `GET /api/v1/farmer/match` 실제 로직 연결
- [ ] "관심 농가에 연락 요청" 메일 발송

**Frontend**
- [ ] `app/analyze/farmer/page.tsx` 4단계: 농가 매칭
- [ ] `components/results/FarmerMatchCard.tsx`
- [ ] `app/farmer/page.tsx` (페르소나 2: 농가 입장 페이지)
  - "우리 작물이 어떤 식품기업에 매칭되는지" 보여주기

---

### Phase 4: P3 + 완성도 + 발표 준비 (Week 11~13, 06.10 ~ 06.30)

#### Week 11 (06.10 ~ 06.16): ROI 예측 + 출품용 형식 완성

**Backend (ROI)**
- [ ] `app/core/roi/predictor.py` Prophet 기반 간이 예측
  - KATI 시계열 → 동일 카테고리 평균 수출 성장률
  - 결과는 "참고값"으로 명시, 신뢰구간 강조
- [ ] `POST /api/v1/roi/predict` 연결

**Frontend (ROI)**
- [ ] `components/results/ROIChart.tsx` (Prophet 결과 + 신뢰구간)
- [ ] 견적 페이지에 ROI 섹션 통합

**출품용 완성도 — 로그인 / 결제 / 관리자** (차별점 아님, 형식 최소화)
- [ ] **로그인 (Supabase Auth)**
  - Magic Link 단일 버튼 (또는 Google OAuth 추가)
  - 비로그인 상태에서도 분석 흐름 작동, "결과 저장 / 견적 신청" 시점에만 로그인 유도
  - `users` 테이블 + `user_id` FK를 `analysis_log`, `quote_request`에 추가
  - 자체 비밀번호·회원가입 폼 만들지 않음
- [ ] **결제 (Stripe Test mode)**
  - Stripe Checkout 단일 페이지 (리드 매칭 수수료 75,000원 가정)
  - **Test mode 키만 사용** — 실청구 X, 출품 시 "데모 결제입니다" 안내 배너
  - 성공 시 결제 완료 화면 + 인증기관 자동 메일 트리거 연동
- [ ] **관리자 페이지**
  - `/admin` 라우트, `role=admin` 단순 체크 (RBAC 풀구현 X)
  - 시드 데이터 CRUD 4종: 성분(`ingredients`), 인증기관(`agencies`), 지원사업(`support_programs`), 농가(`farmers`)
  - Mantine `DataTable` 활용, 폼은 기존 `@mantine/form` 재사용

#### Week 12 (06.17 ~ 06.23): 완성도 개선 + 시연 준비

- [ ] 페르소나 시나리오 2개 종단 테스트
  - ① 김떡볶 대표 (떡볶이 소스 매출 80억) — 전체 5단계 흐름
  - ② 박영농 조합장 (전남 영광 작목반) — 농가 페이지 흐름
- [ ] **출품용 풀 시나리오 1회 점검**: 비로그인 분석 → Magic Link 로그인 → 견적 저장 → Stripe Test 결제 → 인증기관 자동 메일 발송 → 관리자 페이지에서 결제·시드 데이터 확인
- [ ] 버그 수정, UI 다듬기, 모바일 반응형 점검
- [ ] 시연용 데모 데이터 미리 셋업
  - 라이브 데모 실패 대비 미리 분석 완료된 결과 페이지 1개 준비
- [ ] 영상 데모 1~2분짜리 백업 제작 (라이브 데모 안 될 때 대비)
- [ ] 성능 최적화 (이미지 압축, API 응답 캐싱)

#### Week 13 (06.24 ~ 06.30): 제출

- [ ] 공식 기획서(.hwp) 완성
- [ ] 발표 자료(3분) 작성
  - 슬라이드 5장 이내, 실제 데모 비중 60%
- [ ] 별도 포트폴리오 파일
  - 데이터 활용도 표, 비즈니스 모델 캔버스, 화면 모음
- [ ] 최종 배포 점검 (Vercel + Railway 안정성)
- [ ] **06.30 23:59 제출** ✅

---

## 3. 환경 변수 예시

### `frontend/.env.local.example`

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=FarmHalal AI

# Supabase Auth (Magic Link)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Stripe (Test mode)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### `backend/.env.example`

```bash
# Database
DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/farmhalal

# OpenAI
OPENAI_API_KEY=sk-...
OPENAI_VISION_MODEL=gpt-4o
OPENAI_EMBEDDING_MODEL=text-embedding-3-small

# 공공데이터 OpenAPI
MAFRA_API_KEY=
NONGSARO_API_KEY=
KATI_API_KEY=
KADX_API_KEY=
CES_API_KEY=

# 이메일 (견적 요청 발송)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=

# Supabase (서버측 검증·관리자 작업용)
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_JWT_SECRET=

# Stripe (Test mode 키만, 실청구 X)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# 관리자 (admin 페이지 접근 화이트리스트)
ADMIN_EMAILS=code@gmail.com

# CORS
CORS_ORIGINS=http://localhost:3000,https://farmhalal.vercel.app

# Logging
LOG_LEVEL=INFO
```

---

## 4. 핵심 API 명세

### POST `/api/v1/analyze`

**Request (multipart/form-data)**
```typescript
{
  label_image: File;        // 라벨 이미지
  company: {
    name: string;
    industry: string;
    revenue: number;        // 억원
    product_count: number;
    target_countries: string[];
  };
}
```

**Response**
```typescript
{
  analysis_id: string;
  ingredients: Array<{
    name: string;
    name_ko: string;
    status: 'pass' | 'warning' | 'fail';
    category: 'haram' | 'mashbooh' | 'halal';
    note: string;
  }>;
  alternatives: Array<{
    original_ingredient: string;
    suggested: string;
    suggested_ko: string;
    crop_code: string;       // 농사로 작물코드
    farmer_count: number;    // 매칭 가능 농가 수
  }>;
  overall_score: number;     // 0~100 (BPJPH 기준 적합도)
}
```

### POST `/api/v1/quote`

**Request**
```typescript
{
  analysis_id: string;
  product_count: number;
  process_complexity: 'low' | 'medium' | 'high';
  target_countries: string[];
}
```

**Response**
```typescript
{
  quotes: Array<{
    agency: 'KMF' | 'KHA' | 'KOHAS' | 'IHCC';
    cost_min: number;        // 만원
    cost_max: number;
    duration_min: number;    // 일
    duration_max: number;
    confidence: 'high' | 'medium' | 'low';
  }>;
}
```

### GET `/api/v1/support/match?company_id=`

**Response**
```typescript
{
  matches: Array<{
    program_name: string;
    agency: string;
    subsidy_rate: number;    // 0.5 = 50%
    max_amount: number;      // 만원
    eligibility_score: number;
    apply_url: string;
  }>;
}
```

### GET `/api/v1/farmer/match?crop_code=`

**Response**
```typescript
{
  farmers: Array<{
    name: string;
    location: string;
    crop: string;
    annual_volume_kg: number;
    certifications: string[];  // ['친환경', '유기', 'GAP']
    contact_request_url: string;
  }>;
}
```

### POST `/api/v1/roi/predict`

**Request**
```typescript
{
  product_category: string;
  target_countries: string[];
  estimated_export_volume: number;
}
```

**Response (참고값)**
```typescript
{
  forecast: Array<{
    year: number;
    expected_revenue_min: number;  // 만원
    expected_revenue_max: number;
  }>;
  disclaimer: string;
}
```

---

## 5. 공공데이터 활용 매핑

| 기능 | 활용 공공데이터 |
|---|---|
| 성분 진단 | 식약처 CES Food DB, 식품영양성분 DB(농식품부) |
| 대체재 추천 | 농사로(nongsaro.go.kr) 작물 정보, 농식품 빅데이터 거래소(KADX) |
| 비용 예측 | 공개 인증 사례 + 인증기관 협조 데이터 |
| 지원사업 매칭 | 농식품 수출바우처(aT), 농식품 공공데이터 포털 사업정보 |
| 농가 매칭 | 농사로 작물 분류, 영농조합법인 공시 정보 |
| ROI 예측 | aT KATI 농식품수출정보, 관세청 TRASS 시계열 |

---

## 6. 도커 구성 (로컬 개발)

### `docker-compose.yml`

```yaml
version: '3.9'

services:
  db:
    image: pgvector/pgvector:pg16
    restart: unless-stopped
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: farmhalal
    ports:
      - '5432:5432'
    volumes:
      - pg_data:/var/lib/postgresql/data

  backend:
    build: ./backend
    restart: unless-stopped
    env_file: ./backend/.env
    ports:
      - '8000:8000'
    depends_on:
      - db
    volumes:
      - ./backend:/app
    command: uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

volumes:
  pg_data:
```

Frontend는 로컬 `npm run dev`로 실행 (Vercel 친화적).

---

## 7. 인력 배치 (3인 팀 가정)

| 역할 | 주요 책임 | Phase별 집중 |
|---|---|---|
| **PM/기획** | 데이터 협조, 발표자료, 기획서(.hwp), 페르소나 시나리오, 시연 데이터 | Phase 1·4 집중 |
| **풀스택 개발자** | Frontend + Backend + 배포 + DB | 전 Phase 균등 |
| **AI/데이터 엔지니어** | 멀티모달 진단, 회귀/시계열 모델, 데이터 정제, 임베딩 | Phase 1·2 집중 |

**총 850시간** = 3명 × 16주 × 평균 18시간/주

---

## 8. 리스크 관리

| 리스크 | 영향 | 대응 |
|---|---|---|
| 인증기관 협조 데이터 미확보 | 비용 예측 모델 정확도 ↓ | 공개 사례 + 휴리스틱으로 신뢰구간 넓게 표시 |
| 농가 실제 데이터 부족 | P2 기능 약화 | 시드 50건으로 데모 작동, 본 운영은 베타에서 |
| GPT-4V API 비용 초과 | 운영 부담 | 캐싱 + 호출당 비용 한도 설정 |
| 4개월 일정 초과 | 미완성 제출 위험 | P3(ROI) 우선 축소, 핵심 P0 데모 사수 |
| 라이브 데모 실패 | 발표 임팩트 ↓ | 미리 분석 완료된 결과 + 영상 백업 준비 |
| 공공데이터 OpenAPI 승인 지연 | Phase 1 지연 | Week 1에 즉시 신청, 지연 시 공개 CSV로 대체 |

---

## 9. 즉시 시작 체크리스트 (Day 1)

```
□ 인증기관 4곳에 협조 요청 이메일 발송
□ 농식품 공공데이터 OpenAPI 키 신청 (data.mafra.go.kr)
□ 농사로 API 키 신청 (nongsaro.go.kr)
□ aT KATI 접근 신청
□ OpenAI API 키 발급 + 결제수단 등록
□ GitHub repo 생성 (frontend / backend 디렉토리 구조 포함)
□ 팀 역할 분담 확정
□ Notion / Linear 프로젝트 보드 셋업
□ Discord/Slack 팀 채널 셋업
□ 첫 스프린트 미팅 (Phase 1 Week 1 작업 분배)
```

---

## 10. 참고 링크

- 농식품 공공데이터 포털: https://data.mafra.go.kr
- 농사로: https://www.nongsaro.go.kr
- aT KATI: https://www.kati.net
- 농식품 빅데이터 거래소(KADX): https://www.kadx.co.kr
- 식약처 CES Food DB: https://www.foodsafetykorea.go.kr
- 한국식품연구원 해외식품인증지원센터: https://www.foodcerti.or.kr
- Mantine 공식 문서: https://mantine.dev
- Mantine UI 템플릿: https://ui.mantine.dev
- FastAPI 공식 문서: https://fastapi.tiangolo.com
- pgvector: https://github.com/pgvector/pgvector

---

**문서 작성**: 2026-05-27
**대회 제출**: 2026-06-30 23:59
**시상식**: 2026-08-13
