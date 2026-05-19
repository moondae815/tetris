# Gemini CLI Project Instructions: Classic Tetris

이 파일은 `classic-tetris` 프로젝트의 아키텍처, 기술 스택, 그리고 개발 컨벤션에 대한 지침을 제공합니다.

## 1. 프로젝트 개요 (Project Overview)

이 프로젝트는 HTML5 Canvas API와 Vanilla JavaScript(ESM)를 사용하여 구현된 클래식 테트리스 웹 애플리케이션입니다.

- **목적**: 고전 테트리스의 게임 플레이를 웹 환경에서 완벽하게 재현.
- **핵심 기술**: Vanilla JS (ES Modules), HTML5 Canvas, CSS3.
- **아키텍처**: 관심사 분리를 위해 모델(Models), 코어(Core), UI 계층으로 나뉘어 있습니다.
  - `src/models/`: 게임의 데이터와 핵심 로직 (`Board`, `Tetromino`).
  - `src/core/`: 게임 루프와 엔진 제어 (`Game`).
  - `src/ui/`: 화면 렌더링 및 UI 업데이트 (`Renderer`).
  - `src/main.js`: 애플리케이션 진입점 및 초기화.

## 2. 빌드 및 실행 (Building and Running)

프로젝트는 Vite를 개발 서버 및 빌드 도구로 사용하며, Vitest를 통해 테스트를 수행합니다.

- **의존성 설치**: `npm install`
- **개발 서버 실행**: `npm run dev`
- **프로젝트 빌드**: `npm run build`
- **결과물 미리보기**: `npm run preview`
- **테스트 실행**: `npm run test` (또는 `npx vitest`)

## 3. 개발 컨벤션 (Development Conventions)

### 코드 스타일 및 아키텍처
- **Modular ESM**: 모든 JavaScript 파일은 ES Modules 형식을 따릅니다 (`import`/`export`).
- **Separation of Concerns**: 로직(`Game`, `Board`)과 시각화(`Renderer`)를 엄격히 분리합니다. 모델은 상태를 관리하고, 렌더러는 전달받은 모델의 상태를 화면에 그리는 역할만 수행합니다.
- **Constants**: 매직 넘버 사용을 지양하고 모든 게임 설정값(그리드 크기, 점수, 색상 등)은 `src/constants.js`에서 관리합니다.

### 테스트 가이드라인
- **TDD 지향**: 새로운 기능을 추가하거나 버그를 수정할 때 테스트 코드를 먼저 작성하거나 동반하는 것을 권장합니다.
- **단위 테스트**: `tests/` 디렉토리에 각 모듈별 단위 테스트(`*.test.js`)를 유지합니다. Vitest를 사용하여 실행합니다.
- **Mocking**: Canvas API 등 브라우저 의존적인 API는 테스트 시 적절히 Mocking하여 테스트의 독립성을 유지합니다.

### 상태 관리 및 UI 연동
- 게임 상태(점수, 줄, 레벨 등)는 `Game` 클래스에서 중앙 집중적으로 관리하며, `requestAnimationFrame` 루프를 통해 업데이트됩니다.
- **Observer Pattern**: `Game` 클래스는 `onStateChange` 콜백을 통해 UI 계층에 상태 변화를 알립니다. `main.js`에서는 이 콜백을 사용하여 DOM 요소를 업데이트함으로써 로직과 UI의 결합도를 낮춥니다.
- **Dual Canvas Rendering**: `Renderer` 클래스는 메인 보드와 NEXT 미리보기 캔버스를 동시에 관리하며, 각 목적에 맞는 드로잉 컨텍스트를 사용합니다.
- 입력 처리는 `main.js`의 이벤트 리스너에서 담당하여 `Game` 인스턴스의 메서드를 호출합니다.
