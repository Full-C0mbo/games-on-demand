package com.gamesondemand.endpoints;

import java.util.List;

import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClient;

import com.gamesondemand.service.Properties;
import com.gamesondemand.service.TwitchAuth;
import com.gamesondemand.service.IGDB.Game;

@RestController
@RequestMapping("/igdb")
public class IGDBServices {

    private final TwitchAuth auth;
    private final Properties props;
    private final RestClient rClient;

    public IGDBServices(TwitchAuth auth, Properties props, RestClient.Builder rClient) {
        this.auth = auth;
        this.props = props;
        this.rClient = rClient.build();
    }

    @GetMapping("/getFields")
    public ResponseEntity<?> getFields() {
        String token = auth.getToken();

        List<Game> games = rClient.post()
                            .uri("https://api.igdb.com/v4/games")
                            .header("Client-ID", props.getID())
                            .header("Authorization", "Bearer " + token)
                            .contentType(MediaType.TEXT_PLAIN)
                            .body("fields *; limit 10;")
                            .retrieve()
                            .body(new ParameterizedTypeReference<List<Game>>() {});

        return ResponseEntity.status(HttpStatus.OK).body(games);
    }

}
