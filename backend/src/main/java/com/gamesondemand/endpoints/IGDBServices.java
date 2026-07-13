package com.gamesondemand.endpoints;

import java.util.List;

import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClient;

import com.gamesondemand.security.Properties;
import com.gamesondemand.service.TwitchAuth;
import com.gamesondemand.service.IGDB.Game;

@RestController
@RequestMapping("/igdb")
public class IGDBServices {

    private final TwitchAuth auth;
    private final Properties props;
    private final RestClient rClient;

    /**
     * Parameters is a class designed to hold JSON values received from the frontend that can be used in various functions.
     */
    static class Parameters {
        public int sortOrder;
        public String sortVal;
        public String search;
        public int limit;
        public int[] platforms;
    }

    /**
     * Constructor method allowing this class instance to get the necessary parameters
     * @param auth - Twitch authorization information
     * @param props - Variable link to a class of getters for Environmental variables
     * @param rClient - The rest client to configure this class with necessary SpringBoot dependencies to be used at runtime
     */
    public IGDBServices(TwitchAuth auth, Properties props, RestClient.Builder rClient) {
        this.auth = auth;
        this.props = props;
        this.rClient = rClient.build();
    }

    /**
     * Helper function for preparing the IDs obtained from the frontend in regards to the platforms to query from. This function is designed to handle any
     * ID amount and ensure that the where clause for them is properly set up.
     * @param platforms - The array of platform IDs to use
     * @return Returns a completed where clause of platforms to filter by.
     */
    private String platformBuilder(int[] platforms) {
        StringBuilder filter = new StringBuilder();

        // Add in the intial where statement
        filter.append("where platforms = (");

        // The for loop goes through the entire array and adds each platform ID into the where clause
        for (int i = 0; i < platforms.length; i++) {
            if (i < platforms.length - 1)
                filter.append(String.format("%d,", platforms[i])); // Add a colon to represent another value should be added aftewards
            else
                filter.append(platforms[i]); // The loop is at the last element, so just add the ID with no colon
        }

        // Add the closing parenthesis and semicolon to finish off the query statement
        filter.append(");");

        return filter.toString(); // Convert the StringBuilder result to a String variable and return it
    }

    /**
     * Private helper function for building the query based on the user's specified parameters they want to search for.
     * @param params - Uses the Parameters special class that is used to hold the data from the JSON body from the frontend. By calling the public
     * variables, the function will use the values provided by the user.
     * @param startingStatement - A starting statement for the query. Contains basic information that is meant to be used by all queries, regardless
     * of user specified parameters.
     * @return Returns the built query to the function that calls it.
     */
    private String QueryBuilder(Parameters params, String startingStatement) {
        StringBuilder buildQuery = new StringBuilder();
        buildQuery.append(startingStatement);

        /*
         * Due to the constraints of IGDB's API, the search and sort features cannot be used at the same time. To allow both to still be useable
         * on the frontend, the backend will use search if search has a value, and sort if search has no value
         */

        // Check if the search value is null, and remove any leading or trailing whitespace. If null, set it to an empty string
        params.search = (params.search != null) ? params.search.trim() : "";

        // Make sure that there is no search parameter, and that a valid sort order has been provided before setting up the sorting query
        if (params.sortOrder != -1 && params.search.isEmpty()) {
            String field = (params.sortVal != null && !params.sortVal.isEmpty()) ? params.sortVal : "id";
            String order = (params.sortOrder == 0) ? "asc" : "desc";
            buildQuery.append(String.format("sort %s %s;", field, order));
        }

        // If there is something entered in the search variable, then the sort order won't be applied and the search query here will be created.
        if (!params.search.isEmpty()) {
            buildQuery.append(String.format(" search \"%s\";", params.search));
        }

        // If there is something in the platforms array, then limit the query to results on platforms matching the provided platform IDs
        if (params.platforms.length > 0) {
            buildQuery.append(" " + platformBuilder(params.platforms));
        }

        // Check if the user provided a valid limit to the number of returned queries
        buildQuery.append(String.format(" limit %d;", (params.limit >= 10) ? params.limit : 10));

        // Return the string after building it concludes
        return buildQuery.toString();
    }

    /**
     * Initial function for getting a set query to be displayed on page load
     * @return Returns the query results, properly formatted
     */
    @GetMapping("/getFields")
    public ResponseEntity<?> getFields() {
        String token = auth.getToken(); // IGDB requires the token from the Twitch session to use their API
        String query = "fields *,cover.*,game_type.*; where game_type = (0,8,9,11); limit 10;"; // Base information to be used in the starting query

        // Send a post request to IGDB's API endpoint
        List<Game> games = rClient.post()
                            .uri("https://api.igdb.com/v4/games")
                            .header("Client-ID", props.getID())
                            .header("Authorization", "Bearer " + token)
                            .contentType(MediaType.TEXT_PLAIN)
                            .body(query)
                            .retrieve()
                            .body(new ParameterizedTypeReference<List<Game>>() {});

        return ResponseEntity.status(HttpStatus.OK).body(games); // Return the list of games to be displayed with an OK status
    }

    /**
     * A dynamic query function that allows the user to send in specific parameters to use in the query along with the usual results.
     * @param params - A custom class defined to receive the JSON body from the frontend containing the specified sorting parameters
     * @return Returns the query results, properly formatted
     */
    @PostMapping("/queryWithParams")
    public ResponseEntity<?> parameterQuery(@RequestBody Parameters params) {
        String token = auth.getToken(); 

        // Instead of using just the base query, the starting text is passed into QueryBuilder with the parameters class variables
        String query = QueryBuilder(params, "fields *,cover.*,game_type.*; where game_type = (0,8,9,11);");

        // Send a post request to the games endpoint with the dynamically adjusted query
        List<Game> games = rClient.post()
                                .uri("https://api.igdb.com/v4/games")
                                .header("Client-ID", props.getID())
                                .header("Authorization", "Bearer " + token)
                                .contentType(MediaType.TEXT_PLAIN)
                                .body(query)
                                .retrieve()
                                .body(new ParameterizedTypeReference<List<Game>>() {});
        
        return ResponseEntity.status(HttpStatus.OK).body(games);
    }

}
