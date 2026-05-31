package com.medicare.pro.service;

import com.medicare.pro.dto.ApiResponse;
import com.medicare.pro.entity.Appointment;
import com.medicare.pro.entity.Doctor;
import com.medicare.pro.entity.User;
import com.medicare.pro.repository.AppointmentRepository;
import com.medicare.pro.repository.DoctorRepository;
import com.medicare.pro.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class AppointmentService {

    @Autowired private AppointmentRepository appointmentRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private DoctorRepository doctorRepository;
    @Autowired private DoctorService doctorService;

    // ── Book appointment ─────────────────────────────────────────
    public ApiResponse<Object> bookAppointment(String userId, Map<String, Object> body) {
        Object docIdObj = body.get("doctorId");
        String date     = body.get("date")     != null ? body.get("date").toString()     : null;
        String time     = body.get("time")     != null ? body.get("time").toString()     : null;

        if (docIdObj == null || date == null || time == null)
            return ApiResponse.fail("doctorId, date and time are required.");

        Long doctorId;
        try { doctorId = Long.parseLong(docIdObj.toString()); }
        catch (Exception e) { return ApiResponse.fail("Invalid doctorId."); }

        Optional<User>   userOpt   = userRepository.findById(Long.parseLong(userId));
        Optional<Doctor> doctorOpt = doctorRepository.findById(doctorId);

        if (userOpt.isEmpty())   return ApiResponse.fail("User not found.");
        if (doctorOpt.isEmpty()) return ApiResponse.fail("Doctor not found.");

        Appointment appt = Appointment.builder()
                .user(userOpt.get())
                .doctor(doctorOpt.get())
                .date(date)
                .time(time)
                .status("pending")
                .build();

        appointmentRepository.save(appt);
        return ApiResponse.ok("Appointment booked successfully!", null);
    }

    // ── Patient: my appointments ─────────────────────────────────
    public ApiResponse<Object> getUserAppointments(String userId) {
        List<Appointment> list = appointmentRepository.findByUserId(Long.parseLong(userId));
        List<Map<String, Object>> result = new ArrayList<>();
        for (Appointment a : list) result.add(toPatientView(a));
        return ApiResponse.ok("Appointments fetched.", result);
    }

    // ── Doctor: their appointments ───────────────────────────────
    public ApiResponse<Object> getDoctorAppointments(String doctorId) {
        List<Appointment> list = appointmentRepository.findByDoctorId(Long.parseLong(doctorId));
        List<Map<String, Object>> result = new ArrayList<>();
        for (Appointment a : list) result.add(toDoctorView(a));
        return ApiResponse.ok("Appointments fetched.", result);
    }

    // ── Doctor: dashboard (profile + stats + recent 5) ───────────
    public ApiResponse<Object> getDoctorDashboard(String doctorId) {
        Long id = Long.parseLong(doctorId);

        Optional<Doctor> docOpt = doctorRepository.findById(id);
        if (docOpt.isEmpty()) return ApiResponse.fail("Doctor not found.");

        List<Appointment> all = appointmentRepository.findByDoctorId(id);

        // Count stats
        int total    = all.size();
        int pending  = 0, approved = 0, rejected = 0;
        for (Appointment a : all) {
            if ("pending".equals(a.getStatus()))  pending++;
            else if ("approved".equals(a.getStatus())) approved++;
            else if ("rejected".equals(a.getStatus())) rejected++;
        }

        // Recent 5 appointments (latest first)
        List<Appointment> sorted = new ArrayList<>(all);
        sorted.sort((a, b) -> {
            if (a.getCreatedAt() == null) return 1;
            if (b.getCreatedAt() == null) return -1;
            return b.getCreatedAt().compareTo(a.getCreatedAt());
        });
        List<Map<String, Object>> recent = new ArrayList<>();
        for (int i = 0; i < Math.min(5, sorted.size()); i++) {
            recent.add(toDoctorView(sorted.get(i)));
        }

        // Build response matching what frontend expects:
        // { doctor: {...}, stats: { total, pending, approved, rejected }, appointments: [...] }
        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("total",    total);
        stats.put("pending",  pending);
        stats.put("approved", approved);
        stats.put("rejected", rejected);

        Map<String, Object> data = new LinkedHashMap<>();
        data.put("doctor",       doctorService.toMap(docOpt.get()));
        data.put("stats",        stats);
        data.put("appointments", recent);

        return ApiResponse.ok("Dashboard fetched.", data);
    }

    // ── Doctor: update appointment status ────────────────────────
    public ApiResponse<Object> updateStatus(String doctorId, Map<String, Object> body) {
        Object apptIdObj = body.get("appointmentId");
        String status    = body.get("status") != null ? body.get("status").toString() : null;

        if (apptIdObj == null || status == null)
            return ApiResponse.fail("appointmentId and status are required.");

        Long apptId;
        try { apptId = Long.parseLong(apptIdObj.toString()); }
        catch (Exception e) { return ApiResponse.fail("Invalid appointmentId."); }

        if (!Arrays.asList("approved", "rejected").contains(status))
            return ApiResponse.fail("Status must be 'approved' or 'rejected'.");

        Optional<Appointment> opt = appointmentRepository.findById(apptId);
        if (opt.isEmpty()) return ApiResponse.fail("Appointment not found.");

        Appointment appt = opt.get();
        if (!appt.getDoctor().getId().toString().equals(doctorId))
            return ApiResponse.fail("Unauthorized.");

        appt.setStatus(status);
        appointmentRepository.save(appt);
        return ApiResponse.ok("Appointment " + status + ".", null);
    }

    // ── Appointment → patient view ────────────────────────────────
    private Map<String, Object> toPatientView(Appointment a) {
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("_id",        a.getId());
        map.put("date",       a.getDate());
        map.put("time",       a.getTime());
        map.put("status",     a.getStatus());
        map.put("doctorInfo", doctorService.toMap(a.getDoctor()));
        return map;
    }

    // ── Appointment → doctor view ─────────────────────────────────
    public Map<String, Object> toDoctorView(Appointment a) {
        User u = a.getUser();
        Map<String, Object> userInfo = new LinkedHashMap<>();
        userInfo.put("name",  u.getName());
        userInfo.put("email", u.getEmail());

        Map<String, Object> map = new LinkedHashMap<>();
        map.put("_id",      a.getId());
        map.put("date",     a.getDate());
        map.put("time",     a.getTime());
        map.put("status",   a.getStatus());
        map.put("userInfo", userInfo);
        return map;
    }
}