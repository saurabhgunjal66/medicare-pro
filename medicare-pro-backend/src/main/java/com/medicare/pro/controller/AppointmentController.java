package com.medicare.pro.controller;

import com.medicare.pro.dto.ApiResponse;
import com.medicare.pro.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Patient appointment endpoints.
 *
 * POST /api/v1/appointment/book              (patient JWT)
 * GET  /api/v1/appointment/my-appointments   (patient JWT)
 */
@RestController
@RequestMapping("/api/v1/appointment")
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    @PostMapping("/book")
    public ResponseEntity<ApiResponse<?>> book(Authentication auth,
                                               @RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(appointmentService.bookAppointment(auth.getName(), body));
    }

    @GetMapping("/my-appointments")
    public ResponseEntity<ApiResponse<?>> myAppointments(Authentication auth) {
        return ResponseEntity.ok(appointmentService.getUserAppointments(auth.getName()));
    }
}
