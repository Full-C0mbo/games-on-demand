package com.gamesondemand.service.IGDB;

import com.fasterxml.jackson.annotation.JsonProperty;

public record Cover(
    long id,
    @JsonProperty("image_id") String imageId,
    int width,
    int height
) {}
