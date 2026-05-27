FROM python:3.11-slim

# uv 설치
RUN pip install --no-cache-dir uv

WORKDIR /app

# 의존성 먼저 복사·설치 (Docker 캐시 활용)
COPY pyproject.toml uv.lock* ./
RUN uv sync --frozen --no-dev || uv sync --no-dev

# 앱 코드
COPY . .

EXPOSE 8000

CMD ["uv", "run", "uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
