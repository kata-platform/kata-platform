# Mobile App (@kata/mobile)

Expo를 사용한 크로스 플랫폼 모바일 애플리케이션입니다.

## 기술 스택

- **Expo** ~54.0 - React Native 개발 플랫폼
- **React** 19.1 - UI 라이브러리
- **Expo Router** - 파일 기반 네비게이션
- **tRPC** - 타입 안전한 API 통신
- **React Query** - 서버 상태 관리

## 시작하기

### 개발 모드

```bash
pnpm dev
```

### 플랫폼별 실행

```bash
pnpm ios        # iOS 시뮬레이터
pnpm android    # Android 에뮬레이터
pnpm web        # 웹 브라우저
```

## 스크립트

- `pnpm dev` / `pnpm start` - 개발 서버 시작
- `pnpm ios` - iOS에서 실행
- `pnpm android` - Android에서 실행
- `pnpm web` - 웹에서 실행
- `pnpm typecheck` - 타입 체크
- `pnpm lint` - ESLint 실행
- `pnpm format` - Prettier 포맷팅

## 프로젝트 구조

```
app/                 # Expo Router 화면 (파일 기반 라우팅)
├── _layout.tsx      # 루트 레이아웃
├── index.tsx        # 홈 화면
└── CreateTodo.tsx   # Todo 생성 화면

components/          # 재사용 가능한 컴포넌트
hooks/              # 커스텀 훅
utils/              # 유틸리티 함수
constants/          # 상수 (색상, 스타일 등)
```

## 경로 별칭

TypeScript 경로 별칭을 지원합니다:

```typescript
import { Component } from '@/components/Component';
import { useCustomHook } from '@/hooks/useCustomHook';
import { helper } from '@/utils/helper';
import { COLORS } from '@/constants/colors';
```

## API 통신

백엔드와 tRPC를 통해 타입 안전하게 통신합니다:

```typescript
import { trpc } from '@kata/trpc/client';

// 자동 완성과 타입 체크 지원
const { data: todos } = trpc.todo.getAllTodos.useQuery();
const createMutation = trpc.todo.createTodo.useMutation();
```

## 환경 변수

`.env` 파일을 생성하고 다음 변수를 설정하세요:

```env
EXPO_PUBLIC_TRPC_URL=http://localhost:3000/trpc
```

`EXPO_PUBLIC_` 접두사가 붙은 변수만 클라이언트에서 접근 가능합니다.

## 스타일링

React Native의 StyleSheet API를 사용합니다:

```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
```
