package com.medicare.pro.dto;

public class ApiResponse<T> {

    private boolean success;
    private String message;
    private T data;
    private String token;

    public ApiResponse() {}

    public ApiResponse(boolean success, String message, T data, String token) {
        this.success = success;
        this.message = message;
        this.data    = data;
        this.token   = token;
    }

    // ── Factory methods (explicit type to avoid Eclipse inference issues) ──
    public static <T> ApiResponse<T> ok(String message, T data) {
        ApiResponse<T> r = new ApiResponse<T>();
        r.success = true; r.message = message; r.data = data;
        return r;
    }

    public static <T> ApiResponse<T> ok(String message, T data, String token) {
        ApiResponse<T> r = new ApiResponse<T>();
        r.success = true; r.message = message; r.data = data; r.token = token;
        return r;
    }

    public static ApiResponse<Object> fail(String message) {
        ApiResponse<Object> r = new ApiResponse<Object>();
        r.success = false; r.message = message;
        return r;
    }

    // ── Getters ──────────────────────────────────────────────────
    public boolean isSuccess()  { return success; }
    public String getMessage()  { return message; }
    public T getData()          { return data; }
    public String getToken()    { return token; }

    // ── Setters ──────────────────────────────────────────────────
    public void setSuccess(boolean success) { this.success = success; }
    public void setMessage(String message)  { this.message = message; }
    public void setData(T data)             { this.data = data; }
    public void setToken(String token)      { this.token = token; }
}
