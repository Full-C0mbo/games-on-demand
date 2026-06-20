package com.gamesondemand.service;

import org.springframework.stereotype.Component;

import io.github.cdimascio.dotenv.Dotenv;

/*
 * Configuration class designed to fetch the necessary environmental variables for dealing with Twitch's API, which in turn
 * will allow this project to use the public API from IGDB to handle displaying the necessary games on the frontend.
 */
@Component
public class Properties {
    // Create the variable for loading the .env file
    private Dotenv dotenv = Dotenv.load();

    // Define getters as direct access to the variables outside of this class are prohibited. Values come directly from environmental variables
    public String getURL(){
        return dotenv.get("CLI_URL");
    }

    public String getID(){
        return dotenv.get("CLI_KEY");
    }

    public String getSecret(){
        return dotenv.get("CLI_SEC");
    }
}
