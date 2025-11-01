# @kata/env

Zod를 사용한 타입 안전한 환경 변수 검증 패키지입니다.

## 개요

이 패키지는 모노레포 전체에서 사용되는 환경 변수를 타입 안전하게 검증하고 사용할 수 있도록 합니다.

## 사용법

### 환경 변수 정의

```typescript
// packages/env/src/index.ts
import { z } from 'zod';

export const env = z
  .object({
    NODE_ENV: z.enum(['development', 'production', 'test']),
    PORT: z.string().default('3000'),
    API_URL: z.string().url(),
  })
  .parse(process.env);

export type Env = z.infer<typeof env>;
```

### 애플리케이션에서 사용

```typescript
import { env } from '@kata/env';

const port = env.PORT; // 타입 안전!
const apiUrl = env.API_URL;
```

## 장점

- **타입 안전성**: TypeScript 타입 추론을 통한 자동 완성 지원
- **런타임 검증**: 애플리케이션 시작 시 필수 환경 변수 검증
- **명확한 문서화**: 필요한 환경 변수가 코드로 문서화됨
- **기본값 지원**: 선택적 환경 변수에 대한 기본값 설정 가능

## Dependencies

- `zod` - 스키마 검증
