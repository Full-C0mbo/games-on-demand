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
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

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
        Cookie[] cookies = req.getCookies(); // Retrieves a list of all cookies from the webpage
        String token = null;

        if (cookies == null) { // Exit if there are no cookies present whatsoever
            return ResponseEntity.status(HttpStatus.NO_CONTENT).body("No Cookies.");
        }

        for (Cookie c : cookies) { // Search through the list of cookies and attempt to find the specified user token
            if (c.getName().equals("token")) {
                token = c.getValue(); // Set the token variable if the requested data is found
                break; // Prematurely exit the loop before searching any remaining cookies
            }
        }

        if (token == null) { // If no matching data was found and token is still null, send a response to signal the user needs to log in
            return ResponseEntity.status(HttpStatus.NO_CONTENT).body("Currently logged out");
        }

        // Everything below is run when a match cookie found, and the user's information will be decrypted
        SecretKey sKey = Keys.hmacShaKeyFor(Decoders.BASE64.decode(props.getKey())); // Retrieve the secret key for decryption
        Claims claims;
        try {
            claims = Jwts.parser()
                         .verifyWith(sKey)
                         .build()
                         .parseSignedClaims(token)
                         .getPayload();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid or expired token.");
        }
        
        Map<String, String> user = new HashMap<>();
        user.put("id", claims.getSubject());
        user.put("username", claims.get("username", String.class));
        user.put("role", claims.get("userRole", String.class));

        return ResponseEntity.status(HttpStatus.OK).body(user);
    }

    @PostMapping("/logout")
    private ResponseEntity<?> userLogout(HttpServletResponse res) {
        Cookie cookie = new Cookie("token", "");
        cookie.setHttpOnly(true);
        cookie.setSecure(true);
        cookie.setPath("/");
        cookie.setMaxAge(0);
        res.addCookie(cookie);

        return ResponseEntity.status(HttpStatus.OK).body("Logged out.");
    }
    
}
