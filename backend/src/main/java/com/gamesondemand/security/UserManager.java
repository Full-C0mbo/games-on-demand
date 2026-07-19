package com.gamesondemand.security;

import java.util.HashMap;
import java.util.Map;

import javax.crypto.SecretKey;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.HttpServletRequest;

@RestController
public class UserManager {

    private static Properties props; // Allows the use of environment variables

    public UserManager(Properties props) {
        UserManager.props = props;
    }

    /**
     * Handles passing information to the frontend, the information being passed depends on whether or not the user is currently logged into the website.
     * @param req - Allows the retrieval of cookies from the webpage without being passed a variable.
     * @return Returns an HTTP response with the status of the request.
     */
    @PostMapping("/whoami")
    private ResponseEntity<?> confirmUser(HttpServletRequest req ) {
        String header = req.getHeader("Authorization");
        String token = null;

        if (header != null && header.startsWith("Bearer ")) {
            token = header.substring(7); // Characters 0-6 = "Bearer ", token starts on the 7th character 

            if (token == null) { // If token is still null, send a response to signal the user needs to log in
                return ResponseEntity.status(HttpStatus.NO_CONTENT).body("Currently logged out");
            } else {
                // Everything in this block is run when a user session is found, and the user's information will be decrypted
                final SecretKey SECRET_KEY = Keys.hmacShaKeyFor(Decoders.BASE64.decode(props.getKey())); // Retrieve the secret key for decryption
                Claims claims;
                try {
                    claims = Jwts.parser()
                                .verifyWith(SECRET_KEY)
                                .build()
                                .parseSignedClaims(token)
                                .getPayload();
                } catch (Exception e) {
                    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid or expired token.");
                }
                
                Map<String, String> user = new HashMap<>(); // Create a hash map to store important user information
                user.put("id", claims.getSubject());
                user.put("username", claims.get("username", String.class));
                user.put("role", claims.get("userRole", String.class));

                return ResponseEntity.status(HttpStatus.OK).body(user);
            }
        } else {
            return ResponseEntity.status(HttpStatus.NO_CONTENT).body("Not Logged In.");
        }
    }
    
}
