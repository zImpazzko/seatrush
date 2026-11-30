package com.seatrush.backend.catalog;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SeatRepository extends JpaRepository<Seat, Long> {
    List<Seat> findByEvent_IdOrderByLabelAsc(Long eventId);
}
