FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /build
COPY pom.xml .
COPY src/main/java src/main/java
COPY src/main/resources src/main/resources
RUN mvn -B -ntp -DskipTests package

FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /build/target/RoletaBackend-*.jar app.jar
USER 10001
ENTRYPOINT ["java", "-Xmx256m", "-jar", "app.jar"]
