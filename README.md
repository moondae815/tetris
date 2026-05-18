# Classic Tetris (클래식 테트리스)

HTML5 Canvas와 Vanilla JavaScript로 구현한 클래식 스타일의 웹 테트리스 게임입니다. 고전 아케이드의 손맛을 재현하면서도 깔끔한 모던 레트로 디자인을 적용했습니다.

## 🎮 주요 기능

- **클래식 로직**: 10x20 그리드, 7종의 테트로미노(I, J, L, O, S, T, Z) 완벽 구현.
- **점수 및 레벨 시스템**: 줄 제거 수에 따른 차등 점수 부여 및 10라인마다 레벨업(속도 증가).
- **미리보기**: 다음에 나올 블록을 확인할 수 있는 NEXT 패널.
- **시각 효과**: 입체감 있는 블록 디자인(Bevel Effect)과 깔끔한 사이드바 UI.
- **안정성**: Vitest를 이용한 30개 이상의 단위 테스트로 핵심 로직 검증.

## 🕹 조작 방법

| 키 | 동작 |
| :--- | :--- |
| `←` / `→` | 왼쪽 / 오른쪽 이동 |
| `↑` | 블록 회전 (시계 방향) |
| `↓` | 소프트 드롭 (낙하 속도 증가) |
| `Space` | **하드 드롭** (즉시 착지) |

## 🛠 기술 스택

- **Language**: JavaScript (ESM)
- **Rendering**: HTML5 Canvas API
- **Styling**: Vanilla CSS
- **Testing**: Vitest
- **Build Tool**: Vite (개발 환경)

## 🚀 시작하기

### 설치
```bash
npm install
```

### 실행
별도의 빌드 과정 없이 `index.html` 파일을 브라우저로 직접 열거나, Vite를 사용하여 개발 서버를 실행할 수 있습니다.
```bash
# 개발 서버 실행 (선택 사항)
npx vite
```

### 테스트 실행
```bash
npm test
```

## 🏗 프로젝트 구조

- `src/models/`: `Board`, `Tetromino` 등 핵심 데이터 모델
- `src/core/`: `Game` 엔진 및 메인 루프 로직
- `src/ui/`: `Renderer` 등 화면 그리기 로직
- `src/constants.js`: 게임 설정 및 상수 정의
- `tests/`: 기능별 단위 테스트 코드
