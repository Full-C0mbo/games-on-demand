package com.gamesondemand.service;

import com.fasterxml.jackson.annotation.JsonProperty;

/*
 * Used to hold the returned information from Twitch's API concerning the retrieved access token, which is returned as a JSON Object in the
 * following format below 
 */
public record TokenResponse (
    @JsonProperty("access_token") String accessToken,   // The actual token
    @JsonProperty("expires_in") long expiresIn,         // How long before it is unusable, given in seconds
    @JsonProperty("token_type") String tokenType        // What kind of access the token should grant the user
) {}
