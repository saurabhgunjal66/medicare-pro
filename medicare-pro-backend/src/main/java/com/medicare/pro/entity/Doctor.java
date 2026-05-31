package com.medicare.pro.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "doctors")
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "first_name", nullable = false)
    private String firstName;

    @Column(name = "last_name", nullable = false)
    private String lastName;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String phone;

    @Column(nullable = false)
    private String specialization;

    @Column(nullable = false)
    private Integer experience;

    @Column(name = "fees_per_consultation", nullable = false)
    private Double feesPerConsultation;

    @Column(nullable = false)
    private String address;

    @Column(name = "timing_start")
    private String timingStart;

    @Column(name = "timing_end")
    private String timingEnd;

    private String website;

    @Column(nullable = false)
    private String status = "approved";

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public Doctor() {}

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (status == null) status = "approved";
    }

    // ── Getters ──────────────────────────────────────────────────
    public Long getId()                    { return id; }
    public String getFirstName()           { return firstName; }
    public String getLastName()            { return lastName; }
    public String getEmail()               { return email; }
    public String getPassword()            { return password; }
    public String getPhone()               { return phone; }
    public String getSpecialization()      { return specialization; }
    public Integer getExperience()         { return experience; }
    public Double getFeesPerConsultation() { return feesPerConsultation; }
    public String getAddress()             { return address; }
    public String getTimingStart()         { return timingStart; }
    public String getTimingEnd()           { return timingEnd; }
    public String getWebsite()             { return website; }
    public String getStatus()              { return status; }
    public LocalDateTime getCreatedAt()    { return createdAt; }

    // ── Setters ──────────────────────────────────────────────────
    public void setId(Long id)                           { this.id = id; }
    public void setFirstName(String firstName)           { this.firstName = firstName; }
    public void setLastName(String lastName)             { this.lastName = lastName; }
    public void setEmail(String email)                   { this.email = email; }
    public void setPassword(String password)             { this.password = password; }
    public void setPhone(String phone)                   { this.phone = phone; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }
    public void setExperience(Integer experience)        { this.experience = experience; }
    public void setFeesPerConsultation(Double fees)      { this.feesPerConsultation = fees; }
    public void setAddress(String address)               { this.address = address; }
    public void setTimingStart(String timingStart)       { this.timingStart = timingStart; }
    public void setTimingEnd(String timingEnd)           { this.timingEnd = timingEnd; }
    public void setWebsite(String website)               { this.website = website; }
    public void setStatus(String status)                 { this.status = status; }
    public void setCreatedAt(LocalDateTime createdAt)    { this.createdAt = createdAt; }

    // ── Builder ──────────────────────────────────────────────────
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String firstName, lastName, email, password, phone;
        private String specialization, address, timingStart, timingEnd, website;
        private Integer experience;
        private Double feesPerConsultation;
        private String status = "approved";

        public Builder id(Long id)                           { this.id = id; return this; }
        public Builder firstName(String v)                   { this.firstName = v; return this; }
        public Builder lastName(String v)                    { this.lastName = v; return this; }
        public Builder email(String v)                       { this.email = v; return this; }
        public Builder password(String v)                    { this.password = v; return this; }
        public Builder phone(String v)                       { this.phone = v; return this; }
        public Builder specialization(String v)              { this.specialization = v; return this; }
        public Builder experience(Integer v)                 { this.experience = v; return this; }
        public Builder feesPerConsultation(Double v)         { this.feesPerConsultation = v; return this; }
        public Builder address(String v)                     { this.address = v; return this; }
        public Builder timingStart(String v)                 { this.timingStart = v; return this; }
        public Builder timingEnd(String v)                   { this.timingEnd = v; return this; }
        public Builder website(String v)                     { this.website = v; return this; }
        public Builder status(String v)                      { this.status = v; return this; }

        public Doctor build() {
            Doctor d = new Doctor();
            d.id = id; d.firstName = firstName; d.lastName = lastName;
            d.email = email; d.password = password; d.phone = phone;
            d.specialization = specialization; d.experience = experience;
            d.feesPerConsultation = feesPerConsultation; d.address = address;
            d.timingStart = timingStart; d.timingEnd = timingEnd;
            d.website = website; d.status = status != null ? status : "approved";
            return d;
        }
    }
}
