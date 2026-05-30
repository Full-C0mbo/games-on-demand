package com.gamesondemand.database;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DBConnection {

    private static Connection c = null;
    public static Connection getConnection(String host, String port, String dbName, String user, String pwd) throws SQLException {
        
        if (c == null || c.isClosed() || !c.isValid(5)) {
            String URL = String.format("jdbc:postgresql://%s:%s/%s", host, port, dbName);
            c = DriverManager.getConnection(URL, user, pwd);
        }

        return c;

    }
    
}
