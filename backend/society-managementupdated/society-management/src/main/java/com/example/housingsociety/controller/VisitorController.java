package com.example.housingsociety.controller;

import com.example.housingsociety.entity.Visitor;
import com.example.housingsociety.service.VisitorService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/visitors")
public class VisitorController {
    private final VisitorService svc;
    public VisitorController(VisitorService svc){ this.svc = svc; }
    @PostMapping("/checkin") public Visitor checkIn(@Valid @RequestBody Visitor v){ return svc.checkIn(v); }
    @PostMapping("/checkout/{id}") public Visitor checkOut(@PathVariable Integer id){ return svc.checkOut(id); }
    @GetMapping public List<Visitor> list(){ return svc.list(); }
    @GetMapping("/flat/{flatNo}")
    public List<Visitor> getByFlatNo(@PathVariable String flatNo) {
        return svc.getByFlatNo(flatNo);
    }

}