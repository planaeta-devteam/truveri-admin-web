# Planeta Admin

Planeta Admin은 관리자 대시보드 플랫폼으로, Next.js 14와 React 18을 기반으로 구축되었습니다.

## 🚀 Getting Started

### 필수 조건

- Node.js 20.x 이상
- npm 10.x 이상

### 설치 방법

```bash
# 저장소 클론
git clone [repository-url]

# 프로젝트 디렉토리로 이동
cd truveri-admin-web

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)를 열어 애플리케이션을 확인하세요.

## 🛠️ 기술 스택

### 코어

- **Next.js & React 18** - 서버 사이드 렌더링과 최신 React 기능 지원
- **TypeScript** - 타입 안정성 보장 및 개발 효율성 향상

### 상태 관리 & 데이터 통신

- **Zustand** - 간결하고 직관적인 상태 관리
- **Tanstack React Query** - 서버 상태 관리 및 API 통신 최적화
- **Axios** - HTTP 요청 처리 클라이언트

### 폼 & 검증

- **React Hook Form** - 성능 최적화된 폼 상태 관리

### UI & 사용자 경험

- **SweetAlert2** - 모달 및 토스트 알림
- **React DatePicker** - 사용성 높은 날짜 선택기
- **React Paginate** - 커스텀 페이지네이션
- **DND Kit** - 드래그 앤 드롭 기능 구현

### 스타일링

- **SASS/SCSS** - 확장된 CSS 기능 활용
- **CSS Modules** - 컴포넌트 스코프 스타일링

## 📂 프로젝트 구조

```
planeta-admin/
├── public/            # 정적 파일
├── src/
│   ├── components/    # 재사용 가능한 컴포넌트
│   ├── pages/         # 페이지 컴포넌트
│   ├── api/           # API 호출 관련 코드
│   ├── hooks/         # 커스텀 훅
│   ├── styles/        # 전역 스타일 및 변수
│   ├── types/         # TypeScript 타입 정의
│   ├── utils/         # 유틸리티 함수
│   └── store/         # Zustand 스토어
└── ...
```

## 🧩 코딩 컨벤션

### 네이밍 규칙

- URL 경로: kebab-case
- 폴더: camelCase
- 파일: camelCase
- 함수: camelCase
- 클래스: snake_case
- 상수: CONSTANT_CASE
