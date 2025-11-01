# @kata/typescript-config

모노레포 전체에서 공유하는 TypeScript 설정입니다.

## 개요

일관된 TypeScript 설정을 통해 전체 프로젝트의 타입 안전성과 개발 경험을 향상시킵니다.

## 제공되는 설정

### base.json

모든 TypeScript 프로젝트의 기본 설정입니다.

```json
{
  "extends": "@kata/typescript-config/base.json"
}
```

**주요 설정:**

- `strict: true` - 엄격한 타입 체킹
- `composite: true` - Project References 지원
- `module: NodeNext` - 최신 Node.js 모듈 시스템
- `noUncheckedIndexedAccess: true` - 배열 인덱스 접근 시 안전성 강화

### node.json

Node.js 백엔드 프로젝트용 설정입니다.

```json
{
  "extends": "@kata/typescript-config/node.json"
}
```

**추가 설정:**

- `emitDecoratorMetadata: true` - NestJS 데코레이터 지원
- `experimentalDecorators: true`
- `types: ["node", "jest"]`

### expo.json

Expo/React Native 프로젝트용 설정입니다.

```json
{
  "extends": "@kata/typescript-config/expo.json"
}
```

**추가 설정:**

- `jsx: react-native`
- `moduleResolution: bundler`
- Expo 전용 타입 정의

## 사용 예시

```json
{
  "extends": "@kata/typescript-config/node.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"]
}
```

## Project References

이 설정들은 TypeScript Project References를 지원하여 모노레포에서 증분 빌드를 가능하게 합니다.
