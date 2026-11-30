package com.seatrush.backend.catalog;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

@SpringBootTest
@Transactional
public class CatalogRepositoryTest {
    @Autowired
    EventRepository events;
    @Autowired
    SeatRepository seats;
    @Autowired
    JdbcTemplate jdbc;

    @Test
    public void findsEventAndOnlyItsSeats(){
        String sql = "INSERT INTO events (name, venue) VALUES (?, ?) RETURNING id";
        Long eventId = jdbc.queryForObject(sql, Long.class, "Test Jazz Night", "Odesa");

        String insertSeat = "INSERT INTO seats (label, event_id) VALUES (?, ?)";
        jdbc.update(insertSeat, "A13", eventId);
        jdbc.update(insertSeat, "A12", eventId);

        Long otherEventId = jdbc.queryForObject(sql, Long.class, "Test Rock Evening ", "Kyiv");
        jdbc.update(insertSeat, "A12", otherEventId);

        Event event = events.findById(eventId).orElseThrow();
        assertEquals("Test Jazz Night", event.getName());

        List<Seat> foundSeats = seats.findByEvent_IdOrderByLabelAsc(eventId);
        List<String> labels = foundSeats.stream()
                .map(seat -> seat.getLabel())
                .toList();

        assertEquals(List.of("A12", "A13"), labels);
    }



}
