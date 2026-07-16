# Create a Maven image in the app directory as the first part of the build
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app

# Copy the pom.xml files and store them in a structure similar to the actual project structure
COPY pom.xml .
COPY backend/pom.xml backend/pom.xml

# Do the same with the Maven related files
COPY .mvn .mvn
COPY mvnw .

# Run a command to mark this file as an executable 
RUN chmod +x mvnw

# Run a command to download all necessary dependencies
RUN ./mvnw -pl backend -am dependency:go-offline

# Copy the actual program from the appropriate folder and put it into the image in a folder matching the project structure
COPY backend/src backend/src

# Compile the entire backend into a runnable jar file. Skips test suite to save time on production builds
RUN ./mvnw -pl backend -am package -DskipTests

# Create a second image for a Java Runtime Environment, separate from the first
FROM eclipse-temurin:17-jre
WORKDIR /app

# Copy the necessities from the previous build (the jar file) and bring it into this one, naming it app.jar
COPY --from=build /app/backend/target/*.jar app.jar

# Expose port 8080 to requests
EXPOSE 8080

# Run the application
ENTRYPOINT ["java", "-jar", "app.jar"]