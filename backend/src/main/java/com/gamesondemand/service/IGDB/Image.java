package com.gamesondemand.service.IGDB;

import com.fasterxml.jackson.annotation.JsonProperty;

public record Image(
    long id,
    long game,
    int height,
    @JsonProperty("image_id") String imageId,
    String url,
    int width
) {}
