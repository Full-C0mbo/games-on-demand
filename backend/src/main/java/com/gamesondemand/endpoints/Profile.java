package com.gamesondemand.endpoints;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.HashMap;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.gamesondemand.database.DBConnection;

import io.github.cdimascio.dotenv.Dotenv;
import jakarta.servlet.http.HttpServletRequest;

@RestController
public class Profile {

    private Dotenv dotenv = Dotenv.load();
    private static final String STATEMENT_A = "SELECT * FROM users WHERE username = ?";
    private static final String STATEMENT_B = "SELECT * FROM profiles WHERE id = ?";

    static class Info {
        public String user;
    }

    @PostMapping("/profileInfo")
    private ResponseEntity<?> getProfileInformation (HttpServletRequest req, @RequestBody Info body) {
        System.out.println("Received user: " + body.user);
        String id = "";
        HashMap<String, String> info = new HashMap<String, String>();

        try (Connection c = DBConnection.getConnection(dotenv.get("DB_HOST"), dotenv.get("DB_PORT"), 
            dotenv.get("DB_NAME"), dotenv.get("DB_USER"), dotenv.get("DB_PWRD"))) {

                try (PreparedStatement p = c.prepareStatement(STATEMENT_A)) {
                    p.setString(1, body.user.toLowerCase());

                    try (ResultSet r = p.executeQuery()) {
                        if (!r.next()) {
                            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No uer found.");
                        } else {
                            id = r.getString("id");
                            info.put("displayName", r.getString("display_name"));
                        }
                    }
                }

                try (PreparedStatement p = c.prepareStatement(STATEMENT_B)) {
                    p.setString(1, id);

                    try (ResultSet r = p.executeQuery()) {
                        if (!r.next()) {
                            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
                        } else {
                            info.put("bio", (r.getString("bio")) == null ? "No bio available!" : r.getString("bio"));
                        }
                    }
                }
        } catch (SQLException e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }

        return ResponseEntity.status(HttpStatus.OK).body(info);
    }
    
}
