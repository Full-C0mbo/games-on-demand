package com.gamesondemand.database;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DBConnection {

    private static Connection c = null;
    public static Connection getConnection(String url, String user, String pwd) throws SQLException {
        
        if (c == null || c.isClosed() || !c.isValid(5)) {
            c = DriverManager.getConnection(url, user, pwd);
        }

        return c;

    }
    
}
