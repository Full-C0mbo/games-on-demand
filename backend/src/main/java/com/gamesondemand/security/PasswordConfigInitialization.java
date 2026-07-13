package com.gamesondemand.security;

import org.springframework.stereotype.Component;

@Component
public class PasswordConfigInitialization {

    public PasswordConfigInitialization(Properties props) {
        PasswordConfig.init(props);
    }

}
