#docker build -f src/main/docker/Dockerfile -t app-recommend .

FROM eclipse-temurin:21.0.9_10-jre-alpine-3.23

ENV LANGUAGE='en_US:en'

RUN mkdir /app
WORKDIR /app

COPY ./build/libs/app-recommend-0.0.1-SNAPSHOT.jar ./app-recommend.jar

CMD ["java", "-jar", "app-recommend.jar"]