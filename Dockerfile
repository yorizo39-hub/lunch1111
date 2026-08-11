# Node.js 24 Alpine 경량화 공식 이미지 사용
FROM node:24-alpine

# 앱 디렉토리 생성 및 설정
WORKDIR /usr/src/app

# 정적 웹 애플리케이션 서빙을 위한 serve 패키지 설치
RUN npm install -g serve

# 소스 코드 복사
COPY . .

# 서비스 포트 지정 (3000번 포트)
EXPOSE 3000

# 컨테이너 실행 시 serve 명령어로 웹 앱 호스팅
CMD ["serve", "-s", ".", "-l", "3000"]
