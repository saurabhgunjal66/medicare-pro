package com.medicare.pro.service;

import com.medicare.pro.dto.ApiResponse;

import com.medicare.pro.entity.Doctor;
import com.medicare.pro.repository.DoctorRepository;
import com.medicare.pro.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class DoctorService {

    @Autowired private DoctorRepository doctorRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private JwtUtil jwtUtil;

    // ── Register ─────────────────────────────────────────────────
    public ApiResponse<Object> register(Map<String, Object> body) {
        String name  = (String) body.get("name");
        String email = (String) body.get("email");
        String pass  = (String) body.get("password");

        if (name == null || email == null || pass == null)
            return ApiResponse.fail("Required fields missing.");

        if (doctorRepository.existsByEmail(email))
            return ApiResponse.fail("Email already registered.");

        // Split full name into first / last
        String[] parts = name.trim().split("\\s+", 2);
        String firstName = parts[0];
        String lastName  = parts.length > 1 ? parts[1] : "";

        Doctor doctor = Doctor.builder()
                .firstName(firstName)
                .lastName(lastName)
                .email(email)
                .password(passwordEncoder.encode(pass))
                .phone(strVal(body, "phone"))
                .address(strVal(body, "address"))
                .specialization(strVal(body, "specialization"))
                .experience(intVal(body, "experience"))
                .feesPerConsultation(doubleVal(body, "feesPerConsultation"))
                .timingStart(strVal(body, "timingStart"))
                .timingEnd(strVal(body, "timingEnd"))
                .website(strVal(body, "website"))
                .status("approved")
                .build();

        doctorRepository.save(doctor);
        return ApiResponse.ok("Doctor registered successfully!", null);
    }

    // ── Login ────────────────────────────────────────────────────
    public ApiResponse<Object> login(Map<String, String> body) {
    	String email = body.get("email") != null ? body.get("email").toString() : null;
        String pass  = body.get("password") != null ? body.get("password").toString() : null;

        if (email == null || pass == null)
            return ApiResponse.fail("Email and password are required.");
        
        Optional<Doctor> opt = doctorRepository.findByEmail(email);
        if (opt.isEmpty()) return ApiResponse.fail("Invalid email or password.");

        Doctor doctor = opt.get();
        if (!passwordEncoder.matches(pass, doctor.getPassword()))
            return ApiResponse.fail("Invalid email or password.");

        String token = jwtUtil.generateToken(doctor.getId().toString(), "DOCTOR");
        return ApiResponse.ok("Login successful!", null, token);
    }

    // ── Get all approved doctors ─────────────────────────────────
    public ApiResponse<Object> getAllDoctors() {
    	List<Doctor> doctors = doctorRepository.findByStatus("approved");
        List<Map<String, Object>> list = new ArrayList<>();
        for (Doctor d : doctors) list.add(toMap(d));
        return ApiResponse.ok("Doctors fetched.", list);
    }

    // ── Get single doctor ─────────────────────────────────────────
    public ApiResponse<Object> getDoctorById(Long id) {
    	Optional<Doctor> opt = doctorRepository.findById(id);
        if (opt.isPresent()) {
            return ApiResponse.ok("Doctor found.", toMap(opt.get()));
        }
        return ApiResponse.fail("Doctor not found.");
    }

    // ── Doctor profile (authenticated) ───────────────────────────
    public ApiResponse<Object> getProfile(String doctorId) {
    	Optional<Doctor> opt = doctorRepository.findById(Long.parseLong(doctorId));
        if (opt.isPresent()) {
            return ApiResponse.ok("Profile fetched.", toMap(opt.get()));
        }
        return ApiResponse.fail("Doctor not found.");
    }

    // ── Helper: entity → map ─────────────────────────────────────
    public Map<String, Object> toMap(Doctor d) {
        Map<String, Object> timings = new HashMap<>();
        timings.put("start", d.getTimingStart());
        timings.put("end",   d.getTimingEnd());

        Map<String, Object> map = new LinkedHashMap<>();
        map.put("_id",                 d.getId());
        map.put("id",                  d.getId());
        map.put("firstName",           d.getFirstName());
        map.put("lastName",            d.getLastName());
        map.put("email",               d.getEmail());
        map.put("phone",               d.getPhone());
        map.put("specialization",      d.getSpecialization());
        map.put("experience",          d.getExperience());
        map.put("feesPerConsultation", d.getFeesPerConsultation());
        map.put("address",             d.getAddress());
        map.put("timings",             timings);
        map.put("website",             d.getWebsite());
        map.put("status",              d.getStatus());
        return map;
    }

    // ── Null-safe value helpers ───────────────────────────────────
    private String strVal(Map<String, Object> m, String key) {
        Object v = m.get(key);
        return v != null ? v.toString() : "";
    }

    private int intVal(Map<String, Object> m, String key) {
        Object v = m.get(key);
        if (v == null) return 0;
        try { return Integer.parseInt(v.toString()); } catch (Exception e) { return 0; }
    }

    private double doubleVal(Map<String, Object> m, String key) {
        Object v = m.get(key);
        if (v == null) return 0.0;
        try { return Double.parseDouble(v.toString()); } catch (Exception e) { return 0.0; }
    }
}



