# 통증 위치 안내 MVP

몸 그림에서 아픈 위치를 단계적으로 선택하고, 위험 신호, 관련 진료과, 근처 병원 검색, 약사 상담용 증상 정리를 제공하는 웹앱 MVP입니다.

## 실행 방법

```bash
npm.cmd install
npm.cmd run dev
```

로컬 확인 주소:

```text
http://127.0.0.1:5173
```

## 배포 전 확인

```bash
npm.cmd test
npm.cmd run build
```

## Vercel 배포 설정

- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`

## 주의

이 앱은 진단을 제공하지 않습니다. 증상을 정리하고 적절한 진료과와 병원 검색을 돕는 안내용 MVP입니다.

