package com.gamesondemand.service.IGDB;

public record Platform(
    long id,
    String name,
    String abbreviation,
    int generation,
    String url
) {}
