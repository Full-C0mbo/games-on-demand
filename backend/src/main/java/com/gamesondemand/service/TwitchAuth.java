package com.gamesondemand.service;

import java.time.Instant;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.util.UriComponentsBuilder;

import com.gamesondemand.security.Properties;

@Service
public class TwitchAuth {
    
    private final RestClient rClient;
    private final Properties props;

    private volatile String tokenInCache;
    private volatile Instant expiresAt = Instant.MIN;

    public TwitchAuth(Properties props, RestClient.Builder builder) {
        this.props = props;
        this.rClient = builder.build();
    }

    /**
     * Function designed to either return the current session token, or create the session token if it has expired or does not exist
     * @return Returns the session token
     */
    public synchronized String getToken() {
        // First, check and see if the token in cache is present and useable. If not, then first call the function to get a proper token before using the getter
        if (tokenInCache == null || Instant.now().isAfter(expiresAt)) {
            tokenInit();
        }

        // Regardless of if the function above was called in the if-statement, this getter will return the cached token all the same
        return tokenInCache;
    }

    /**
     * Helper function to handle initializing the token pertaining to Twitch authorization based on if the token doesn't exist, or if the existing token has expired.
     */
    private void tokenInit() {
        // Define the url with the necessary parameters
        String url = UriComponentsBuilder.fromUriString(props.getURL())
        // ----------- All present parameters are in accordance with what Twitch's API will be looking for on call -----------
                                        .queryParam("client_id", props.getID())
                                        .queryParam("client_secret", props.getSecret())
                                        .queryParam("grant_type", "client_credentials")
                                        .toUriString();

        // Define the response token to get the appropriate information from Twitch in the correct format
        TokenResponse response = rClient.post()
                                        .uri(url) // Uses the built uri above
                                        .retrieve()
                                        .body(TokenResponse.class); // Custom record defined to properly format the JSON response from Twitch
        
        this.tokenInCache = response.accessToken(); // Sets the cached token to the retrieved access token
        this.expiresAt = Instant.now().plusSeconds(response.expiresIn() - 60); // Prevent sync errors and late requests by expiring 1 minute early
    }
    
}
