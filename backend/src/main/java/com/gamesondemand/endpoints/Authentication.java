package com.gamesondemand.endpoints;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.gamesondemand.database.DBConnection;
import com.gamesondemand.security.PasswordConfig;

import io.github.cdimascio.dotenv.Dotenv;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.io.Decoders;

@RestController
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class Authentication {

    private Dotenv dotenv = Dotenv.load(); // Loads an instance of the Dotenv library to use with environmental variables offline

    private static final String LOGIN_QUERY = "SELECT * FROM users WHERE username = ?";

    // Object class used for returning the results of an authentication attempt.
    class AuthResult {
        HttpStatus authStatus;
        String responseMsg;
        
        /**
         * Constructor for initializing a new authentication result
         * @param authStatus - Response for the status; Sent as an HTTP status.
         * @param responseMsg - Contains a message related to the response.
         */
        AuthResult(HttpStatus authStatus, String responseMsg) {
            this.authStatus = authStatus;
            this.responseMsg = responseMsg;
        }
        
    }

    static class UserLoginRQ {
        public String user;
        public String pwd;
    }

    private AuthResult verifyLoginCredentials(Connection c, String user, String pwd) throws SQLException {
        // Set up and execute the query
        PreparedStatement pstmt = c.prepareStatement(LOGIN_QUERY);
        pstmt.setString(1, user);
        ResultSet rs = pstmt.executeQuery();

        if (!rs.next()){    // No query is returned, as the wrong information was provided
            return new AuthResult(HttpStatus.UNAUTHORIZED, "Invalid Credentials.");
        }

        String foundUser = rs.getString("username");

        // In case the user was somehow able to access the actual query successfully, this double-checks the username matches.
        if (foundUser != user) {
            return new AuthResult(HttpStatus.UNAUTHORIZED, "Invalid Credentials");
        } else {
            // Check the user's entered password after confirming the username is correct
            String foundPwd = rs.getString("password");

            if (!(PasswordConfig.verify(pwd, foundPwd))) {
                return new AuthResult(HttpStatus.UNAUTHORIZED, "Invalid Credentials");
            }
        }

        // A query corresponding to the provided credentials was found, and will be handled below
        String userID = rs.getString("id"); // Get the matching user ID
        String userRole = rs.getString("role_type");

        // Create a string to represent the authentication token via JJWT
        final SecretKey SECRET_KEY = Keys.hmacShaKeyFor(Decoders.BASE64.decode(dotenv.get("SEC_KEY")));
        String atkStr = Jwts.builder()
                            .subject(userID)
                            .claim("username", user)
                            .claim("userRole", userRole)
                            .issuedAt(new Date())                                       // Sets issued date at the approximate time it is initialized
                            .expiration(new Date(System.currentTimeMillis() + 3600000)) // 3600000 millis = 3600 sec = 1 hr
                            .signWith(SECRET_KEY)
                            .compact();

        // As we are done with the query received from the database, close the ResultSet and PreparedStatement to free up memory
        rs.close();
        pstmt.close();

        return new AuthResult(HttpStatus.OK, atkStr); // Returns a valid authentication token
    }

    @PostMapping("/getAccess")
    private ResponseEntity<String> userLoginAuthenticate(@RequestBody UserLoginRQ body) {
        Connection c = null;
        AuthResult verification = null;

        try {
            c = DBConnection.getConnection(dotenv.get("DB_HOST"), dotenv.get("DB_PORT"), 
            dotenv.get("DB_NAME"), dotenv.get("DB_USER"), dotenv.get("DB_PWRD"));

            verification = verifyLoginCredentials(c, body.user, body.pwd);
        } catch (SQLException e) {
            e.printStackTrace();
        } finally {                                                     // Since this connection won't be needed anymore, we will close the database connection here
            try {
                if (c != null) {
                    c.close();
                    System.out.println("Closing Connection...");
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        }

        if (verification.authStatus == HttpStatus.UNAUTHORIZED){        // 401. Inform the user if they entered the wrong credentials
            return ResponseEntity.status(verification.authStatus).body(verification.responseMsg);
        } 

        if (verification.authStatus == null) {                          // 500. An error occurred that prevented verification from ever being assigned any value
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Server Error");
        }
        
        return ResponseEntity.status(HttpStatus.CREATED).body(verification.responseMsg); // 201. All clear. Send a valid token

    }


}
