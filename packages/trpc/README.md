# @kata/trpc

tRPC를 사용한 타입 안전한 API 통신을 위한 공유 패키지입니다.

## 개요

이 패키지는 백엔드와 프론트엔드 간의 타입 안전한 API 통신을 위해 tRPC 라우터 타입과 클라이언트 설정을 제공합니다.

## 사용법

### 서버 타입 가져오기

```typescript
import type { AppRouter } from '@kata/trpc/router';
```

### 클라이언트 사용

```typescript
import { trpc } from '@kata/trpc/client';

// tRPC 클라이언트를 사용하여 API 호출
const todos = await trpc.todo.getAllTodos.query();
```

### React Provider 사용

```typescript
import { TrpcProvider } from '@kata/trpc/TrpcProvider';

function App() {
  return (
    <TrpcProvider>
      <YourApp />
    </TrpcProvider>
  );
}
```

## 구조

- `src/server/` - tRPC 라우터 타입 정의
- `src/client/` - tRPC 클라이언트 설정
- `src/client/providers/` - React Provider 컴포넌트

## Peer Dependencies

- `@trpc/server` ^11.7.1
- `zod` ^3.x (타입 검증용)
