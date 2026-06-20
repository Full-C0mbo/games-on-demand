package com.gamesondemand.service.IGDB;

import java.util.List;

public record IGDBImageRecord(
    long id,
    List<Image> images
) {}