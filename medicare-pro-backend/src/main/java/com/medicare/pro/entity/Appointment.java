package com.medicare.pro.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "appointments")
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "doctor_id", nullable = false)
    private Doctor doctor;

    @Column(nullable = false)
    private String date;

    @Column(nullable = false)
    private String time;

    @Column(nullable = false)
    private String status = "pending";

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public Appointment() {}

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (status == null) status = "pending";
    }

    // ── Getters ──────────────────────────────────────────────────
    public Long getId()              { return id; }
    public User getUser()            { return user; }
    public Doctor getDoctor()        { return doctor; }
    public String getDate()          { return date; }
    public String getTime()          { return time; }
    public String getStatus()        { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    // ── Setters ──────────────────────────────────────────────────
    public void setId(Long id)              { this.id = id; }
    public void setUser(User user)          { this.user = user; }
    public void setDoctor(Doctor doctor)    { this.doctor = doctor; }
    public void setDate(String date)        { this.date = date; }
    public void setTime(String time)        { this.time = time; }
    public void setStatus(String status)    { this.status = status; }
    public void setCreatedAt(LocalDateTime t) { this.createdAt = t; }

    // ── Builder ──────────────────────────────────────────────────
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private User user;
        private Doctor doctor;
        private String date, time, status = "pending";

        public Builder user(User user)       { this.user = user; return this; }
        public Builder doctor(Doctor doctor) { this.doctor = doctor; return this; }
        public Builder date(String date)     { this.date = date; return this; }
        public Builder time(String time)     { this.time = time; return this; }
        public Builder status(String status) { this.status = status; return this; }

        public Appointment build() {
            Appointment a = new Appointment();
            a.user = user; a.doctor = doctor;
            a.date = date; a.time = time;
            a.status = status != null ? status : "pending";
            return a;
        }
    }
}
