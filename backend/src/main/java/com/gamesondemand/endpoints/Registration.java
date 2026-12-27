package com.gamesondemand.endpoints;

import java.sql.Array;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDate;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.Random;

import javax.crypto.SecretKey;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.gamesondemand.database.DBConnection;
import com.gamesondemand.security.PasswordConfig;
import com.gamesondemand.security.Properties;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

@RestController
public class Registration {

    private Connection c = null;
    private final Properties props; // Loads a custom class to use environmental variables
    private static final String EMAIL_QUERY = "SELECT * FROM users WHERE email = ?";
    private static final String USER_QUERY = "SELECT * FROM users WHERE username = ?";
    private static final String ID_QUERY = "SELECT * FROM users WHERE id = ?";
    private static final String INSERTION_QUERY = "INSERT INTO users (id, display_name, username, email, password, role_type, " 
                                            + "profile_avatar, acc_standing, security_questions, security_answers, birth_date, signup_date) "
                                            + "VALUES (?, ?, ?, ?, ?, 'PLAYER', NULL, 'GOOD', ?, ?, NULL, ?)";
    private static final int ID_LENGTH = 16;
    private static final String CHAR_POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    public Registration(Properties props) {
        this.props = props;
    }

    static class UserRegisterRQ {
        public String email;
        public String user;
        public String pwd;
        public String[] secQuestions;
        public String[] secAnswers;
    }

    static class EmailChecker {
        public String email;
    }

    static class UserChecker {
        public String user;
    }

    /**
     * Generates a random ID for the new user and checks to make sure that said ID is not already in use before handing it out.
     * @return Returns the available string
     */
    private String IDGeneration() {
        Random rand = new Random();
        StringBuilder str = new StringBuilder();
        boolean inUse = true;

        while (inUse) {
            str = new StringBuilder(ID_LENGTH);
            for(int i = 0; i < ID_LENGTH; i++) {
                char s = CHAR_POOL.charAt(rand.nextInt(CHAR_POOL.length()));
                str.append(s);
            }

            try {
                inUse = searchQuery(str.toString(), ID_QUERY); // Check that the generated ID is not already present within the database
            } catch (SQLException e) { // An error occurred regarding the database, forcing an emergency exit at this point.
                e.printStackTrace();
                return null;
            }
        }

        return str.toString();
    }

    /**
     * Helper function designed to execute a specified query that needs to set one variable, both of which are provided on function call.
     * @param var - The variable to use.
     * @param query - The query to use.
     * @return If a result set is returned, returns true. Otherwise, returns false.
     * @throws SQLException
     */
    private boolean searchQuery(String var, String query) throws SQLException {
        // Define the variable to return
        boolean foundMatch = false;

        // Set up and execute the query
        PreparedStatement pstmt = c.prepareStatement(query);
        pstmt.setString(1, var);
        ResultSet rs = pstmt.executeQuery();

        // The database should return an empty result set. If it doesn't, a matching account was found and the email is in use
        if(rs.next()) {
            foundMatch = true;
        }
        return foundMatch;
    }
 
    /**
     * Initialize the database connection when called through the mapped url.
     */
    @PostMapping("/regsConnInit")
    private void initDatabaseConnection() {
        try{
            if (c == null){
                c = DBConnection.getConnection(props.configDBURL(), props.getUsername(), props.getPassword());
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
 
    /**
     * End the database connection when called through the mapped url.
     */
    @PostMapping("/regsConnEnd")
    private void endDatabaseConnection() {
        try{
            if (c != null){
                c.close(); // If the database connection is still live when this is called, close it as the user will not need it anymore
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
 
    /**
     * Sends a database query to check and see if a specified email is already in use or not.
     * @param body - A specialized class to decode the encoded request before setting up a query.
     * @return Returns a JSON Object to inform the frontend of the status.
     */
    @PostMapping("/emailAvailability")
    private Map<String, Boolean> checkEmailAvailability(@RequestBody EmailChecker body) {
        boolean emailInUse = false; // Variable to be returned
        Map<String, Boolean> response = new HashMap<>(); // HashMap template for sending JSON Response.

        /* In case there was an issue with the initial connection attempt on the frontend's page load, call it here if the Connection
        variable is still null and try again. */
        if (c == null) {
            initDatabaseConnection();

            if (c == null) {
                response.put("emailInUse", emailInUse);
                return response; // If there is STILL a problem, then prevent continuation altogether
            }
        }

        try {
            emailInUse = searchQuery(body.email, EMAIL_QUERY); // Call the helper function to check the database
        } catch (SQLException e) {
            e.printStackTrace();
        }

        // Prepare a proper response now that the database has been checked
        response.put("emailInUse", emailInUse);
        return response;
    }

    /**
     * Sends a database query to check and see if a specified username is already in use or not.
     * @param body - A specialized class to decode the encoded request before setting up a query.
     * @return Returns a JSON Object to inform the frontend of the status.
     */
    @PostMapping("/usernameAvailability")
    private Map<String, Boolean> checkUsernameAvailability(@RequestBody UserChecker body) {
        boolean nameInUse = false; // Variable to be returned
        Map<String, Boolean> response = new HashMap<>(); // HashMap template for sending JSON Response.

        /* In case there was an issue with the initial connection attempt on the frontend's page load, call it here if the Connection
        variable is still null and try again. */
        if (c == null) {
            initDatabaseConnection();

            if (c == null) {
                response.put("nameInUse", nameInUse);
                return response; // If there is STILL a problem, then prevent continuation altogether
            }
        }

        try {
            nameInUse = searchQuery(body.user.toLowerCase(), USER_QUERY); // Call the helper function to check the database
        } catch (SQLException e) {
            e.printStackTrace();
        }

        // Prepare a proper response now that the database has been checked
        response.put("nameInUse", nameInUse);
        return response;
    }

    /**
     * When called through the appropriate URL, use the obtained variables to proper add a new user's information into the database.
     * @param body - A specialized class to handle the encrypted information and break it down into usable variables.
     * @return Returns an HTML code in response to whether there was a success or not.
     */
    @PostMapping("/getRegistration")
    private ResponseEntity<String> registerNewUser(@RequestBody UserRegisterRQ body) {
        String userID = IDGeneration(); // Get an ID for the user
        if (userID == null) { // If the above function fails to generate a valid User ID, do not continue with the rest of the registration process
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("ERROR: Database Connectivity failed.");
        }

        // If for some reason, the connection to the database is lost, reinitialize it here
        if (c == null) {
            initDatabaseConnection();

            if (c == null) { // If reinitialization fails, exit the function with an error
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("ERROR: Database Connectivity failed.");
            }
        }

        // Run a final check to ensure the username and email have not been taken after the user has hit the submit button.
        try {

            if (searchQuery(body.user, USER_QUERY)) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("ERROR: Database Connectivity failed.");
            }

            if (searchQuery(body.email, EMAIL_QUERY)) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("ERROR: Database Connectivity failed.");
            }
        } catch (SQLException e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("ERROR: Database Connectivity failed.");
        }
        
        // Begin preparing to execute the insertion query on the database
        try (PreparedStatement pstmt = c.prepareStatement(INSERTION_QUERY)) {
            // Prepare the two arrays of questions and answers to be inserted into the database.
            Array sQuestions = c.createArrayOf("VARCHAR", body.secQuestions);

            // Encode and encrypt each answer before creating the Array object
            for (int i = 0; i < body.secAnswers.length; i++) {
                body.secAnswers[i] = PasswordConfig.store(body.secAnswers[i]);
            }
            Array sAnswers = c.createArrayOf("VARCHAR", body.secAnswers);

            /* Here the values that are obtained from the user via the frontend will be set within the statement. 
             * Note:
             *  - profile_avatar is nullable, and is not initially set during registration.
             *  - id is assigned by the backend, and is not called from body.
             *  - The array fields are broken down and sent in as a total of 6 separate strings.
            */
            pstmt.setString(1, userID);                                     // ID
            pstmt.setString(2, body.user);                                  // Displayed Username
            pstmt.setString(3, body.user.toLowerCase());                    // Actual Username
            pstmt.setString(4, body.email);                                 // Email
            pstmt.setString(5, PasswordConfig.store(body.pwd));             // Password
            pstmt.setArray(6, sQuestions);                                  // Security Questions
            pstmt.setArray(7, sAnswers);                                    // Security Answers (w/ encryption)
            pstmt.setObject(8, LocalDate.now());                            // User's signup date (sends in the current date)

            // Execute the insertion query and return the number of affected rows. If the affected rows are none, an error occurred in the insertion.
            int affected = pstmt.executeUpdate();
            if (affected == 0) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("ERROR: INSERT Failed - no rows affected.");
            }

        } catch (SQLException e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("ERROR: Database Connectivity failed.");
        }

        // Build the response to send back to the user on the frontend
        final SecretKey SECRET_KEY = Keys.hmacShaKeyFor(Decoders.BASE64.decode(props.getKey()));  // Secret key encoding
        String rtkStr = Jwts.builder()
                            .subject(userID)                                                    // User's unique identifier
                            .claim("username", body.user.toLowerCase())
                            .claim("role_type", "PLAYER")
                            .issuedAt(new Date())                                               // Sets issued date at the approximate time it is initialized
                            .expiration(new Date(System.currentTimeMillis() + 86400000L))       // Token expires after 24 hours
                            .signWith(SECRET_KEY)
                            .compact(); 

        return ResponseEntity.status(HttpStatus.OK).body(rtkStr);
    }
    
}
