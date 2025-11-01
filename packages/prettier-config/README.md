# @kata/prettier-config

모노레포 전체에서 공유하는 Prettier 설정입니다.

## 개요

일관된 코드 포맷팅을 통해 코드 리뷰 시 포맷 관련 논의를 줄이고 코드의 가독성을 향상시킵니다.

## 사용법

`package.json`에 다음을 추가하세요:

```json
{
  "prettier": "@kata/prettier-config"
}
```

또는 `.prettierrc.js` 파일을 생성:

```javascript
module.exports = require('@kata/prettier-config');
```

## 주요 설정

- **printWidth**: 80 - 한 줄의 최대 길이
- **tabWidth**: 2 - 들여쓰기 크기
- **useTabs**: false - 스페이스 사용
- **semi**: true - 세미콜론 사용
- **singleQuote**: true - 작은따옴표 사용
- **trailingComma**: 'es5' - ES5 호환 trailing comma
- **bracketSpacing**: true - 객체 리터럴 괄호 간격

## 에디터 통합

### VS Code

`.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

## Husky Integration

이 프로젝트는 `lint-staged`를 통해 커밋 전에 자동으로 Prettier를 실행합니다.
