package com.medicare.pro.controller;

import com.medicare.pro.dto.ApiResponse;
import com.medicare.pro.service.AppointmentService;
import com.medicare.pro.service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * All doctor-related endpoints.
 *
 * Public:
 *   POST /api/v1/doctor/register
 *   POST /api/v1/doctor/login
 *   GET  /api/v1/doctor/all
 *   GET  /api/v1/doctor/{id}
 *
 * Protected (doctor JWT):
 *   GET  /api/v1/doctor/doctor-info/profile
 *   GET  /api/v1/doctor/doctor-info/appointments
 *   POST /api/v1/doctor/doctor-info/update-status
 */
@RestController
@RequestMapping("/api/v1/doctor")
public class DoctorController {

    @Autowired private DoctorService doctorService;
    @Autowired private AppointmentService appointmentService;

    // ── Public ──────────────────────────────────────────────────

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<?>> register(@RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(doctorService.register(body));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<?>> login(@RequestBody Map<String, String> body) {
        return ResponseEntity.ok(doctorService.login(body));
    }

    @GetMapping("/all")
    public ResponseEntity<ApiResponse<?>> getAllDoctors() {
        return ResponseEntity.ok(doctorService.getAllDoctors());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<?>> getDoctor(@PathVariable Long id) {
        return ResponseEntity.ok(doctorService.getDoctorById(id));
    }

    // ── Protected (doctor) ───────────────────────────────────────

    @GetMapping("/doctor-info/profile")
    public ResponseEntity<ApiResponse<?>> profile(Authentication auth) {
        return ResponseEntity.ok(doctorService.getProfile(auth.getName()));
    }

    @GetMapping("/doctor-info/appointments")
    public ResponseEntity<ApiResponse<?>> appointments(Authentication auth) {
        return ResponseEntity.ok(appointmentService.getDoctorAppointments(auth.getName()));
    }

    @PostMapping("/doctor-info/update-status")
    public ResponseEntity<ApiResponse<?>> updateStatus(Authentication auth,
                                                        @RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(appointmentService.updateStatus(auth.getName(), body));
    }
    //add this last
    @GetMapping("/doctor-info/dashboard")
    public ResponseEntity<ApiResponse<Object>> dashboard(Authentication auth) {
        return ResponseEntity.ok(appointmentService.getDoctorDashboard(auth.getName()));
    }
}
