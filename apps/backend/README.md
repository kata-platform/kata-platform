# Backend (@kata/backend)

NestJS 기반의 백엔드 API 서버입니다.

## 기술 스택

- **NestJS** - Progressive Node.js framework
- **TypeScript** - 타입 안전성
- **nestjs-trpc** - tRPC 통합으로 타입 안전한 API
- **Zod** - 런타임 타입 검증

## 시작하기

### 개발 모드

```bash
pnpm dev
```

### 빌드

```bash
pnpm build
```

### 프로덕션 실행

```bash
pnpm start:prod
```

## 스크립트

- `pnpm dev` - 개발 모드 (hot reload)
- `pnpm build` - 프로덕션 빌드
- `pnpm start` - 일반 시작
- `pnpm start:debug` - 디버그 모드
- `pnpm test` - 단위 테스트
- `pnpm test:e2e` - E2E 테스트
- `pnpm typecheck` - 타입 체크
- `pnpm lint` - ESLint 실행
- `pnpm format` - Prettier 포맷팅

## 프로젝트 구조

```
src/
├── common/          # 공통 유틸리티, 데코레이터 등
├── config/          # 설정 파일
├── todos/           # Todo 모듈
│   ├── todo.router.ts    # tRPC 라우터
│   ├── todo.schema.ts    # Zod 스키마
│   └── todos.service.ts  # 비즈니스 로직
├── utils/           # 유틸리티 함수
└── main.ts          # 애플리케이션 엔트리포인트
```

## API 라우터

tRPC를 사용하여 타입 안전한 API를 제공합니다:

- `todo.getAllTodos` - 모든 Todo 조회
- `todo.getTodoById` - ID로 Todo 조회
- `todo.createTodo` - 새 Todo 생성
- `todo.updateTodo` - Todo 수정
- `todo.deleteTodo` - Todo 삭제

## 환경 변수

`.env` 파일을 생성하고 다음 변수를 설정하세요:

```env
NODE_ENV=development
PORT=3000
```

환경 변수는 `@kata/env` 패키지를 통해 검증됩니다.
