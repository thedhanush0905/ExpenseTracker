package org.example.expensetracker.dto;

public class GoogleOAuthRequest {
    public String name;
    public String email;
    public String idToken;

    public GoogleOAuthRequest() {}

    public GoogleOAuthRequest(String name, String email, String idToken) {
        this.name = name;
        this.email = email;
        this.idToken = idToken;
    }
}
