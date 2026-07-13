package com.gamesondemand.security;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;


public class PasswordConfig {

    private static final BCryptPasswordEncoder bcEndcoder = new BCryptPasswordEncoder();
    private static Properties props;

    public static void init(Properties p) {
        props = p;
    }

    /**
     * Handles the encoding process of the user's entered password. Meant to be a helper function for the public functions below.
     * @param rawPwd - The plain password entered by the user
     * @return Returns the encoded password
     */
    private static String encodePwd(String rawPwd) {
        try {
            String pepper = props.getPep(); // Loads the pepper key, which is used to add an extra layer of security to the password
            MessageDigest mDigest = MessageDigest.getInstance("SHA-256"); // Ensures that the password's byte length is constant for encoding

            // Hashes the password with the added characters to a byte array
            byte[] pwdArray = mDigest.digest((rawPwd + pepper).getBytes(StandardCharsets.UTF_8));
            return Base64.getEncoder().encodeToString(pwdArray); // Process the byte array as a string and return it
        } catch (NoSuchAlgorithmException e) { // MessageDigest throws a NoSuchAlgorithmException on error
            e.printStackTrace();
            return null; // Should any error occur, null is instead returned, and will have to be accounted for by other functions
        }
    }

    /**
     * Called during registration. Prepares a user's entered password to be stored in the database with proper encoding.
     * @param enteredPwd - The plain password entered by the user
     * @return Returns the encoded password
     */
    public static String store(String enteredPwd) {
        return bcEndcoder.encode(encodePwd(enteredPwd));
    }
    
    /**
     * Called during login. Compares the user's entered password with the information already present in the database that was fetched elsewhere.
     * @param enteredPwd - The plain password entered by the user
     * @param storedPwd - The password present within the database, which is encoded.
     * @return True if the passwords are a match, False if they are not.
     */
    public static boolean verify(String enteredPwd, String storedPwd) {
        return bcEndcoder.matches(encodePwd(enteredPwd), storedPwd);
    }
    
}
