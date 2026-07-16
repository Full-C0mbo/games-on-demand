package com.gamesondemand.security;

import org.springframework.core.env.Environment;
import org.springframework.stereotype.Component;

import io.github.cdimascio.dotenv.Dotenv;

/*
 * Configuration class designed to fetch the necessary environmental variables for dealing with Twitch's API, which in turn
 * will allow this project to use the public API from IGDB to handle displaying the necessary games on the frontend.
 */
@Component
public class Properties {
    
    private final Dotenv dotenv;        // Create the variable for loading the .env file
    private final boolean usingDotenv;  // Determines where the environmental variables come from

    public Properties(Environment env) {
        String activeProfile = env.getProperty("spring.profiles.active", "dev");
        this.usingDotenv = activeProfile.equals("dev");

        if (usingDotenv) {              // On the dev branch, and using local environmental variables
            this.dotenv = Dotenv.configure()
                                .directory("../")
                                .ignoreIfMissing()
                                .load();
        } else {                        // On the production branch, and not using local environmental variables
            this.dotenv = null;
        }
    }

    // Determine where to get environmental variables depending on the build
    private String get(String key) {
        return (usingDotenv ? dotenv.get(key) : System.getenv(key));
    }

    /**
     * Returns the appopriate URL for the database depending on the mode the program is in
     * @return Returns a standard postgreSQL for development databases, and a Cloud SQL for production databases
     */
    public String configDBURL() {
        return (usingDotenv ? String.format("jdbc:postgresql://%s:%s/%s", getHost(), getPort(), getName()) : 
        String.format("jdbc:postgresql:///%s?cloudSqlInstance=%s&socketFactory=com.google.cloud.sql.postgres.SocketFactory", getName(), getInstance()));
    }

    // Define getters as direct access to the variables outside of this class are prohibited. Values come directly from environmental variables

    public String getHost() {
        return get("DB_HOST");
    }

     public String getPort() {
        return get("DB_PORT");
    }

     public String getName() {
        return get("DB_NAME");
    }

     public String getPassword() {
        return get("DB_PWRD");
    }

     public String getUsername() {
        return get("DB_USER");
    }

    public String getURL(){
        return get("CLI_URL");
    }

    public String getID(){
        return get("CLI_KEY");
    }

    public String getSecret(){
        return get("CLI_SEC");
    }

    public String getKey() {
        return get("SEC_KEY");
    }

    public String getInstance() {
        return get("SQL_INST");
    }

    String getPep() {
        return get("PEP_KEY");
    }
}
