package com.gamesondemand.service.IGDB;

import com.fasterxml.jackson.annotation.JsonProperty;

public record Game(
    long id,
    String name,
    String summary,
    @JsonProperty("first_release_date") long releaseDate,
    String url,
    int category,
    Cover cover,
    @JsonProperty("game_type") GameType gameType
) {}
