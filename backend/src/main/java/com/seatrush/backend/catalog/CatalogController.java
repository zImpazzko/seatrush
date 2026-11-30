package com.seatrush.backend.catalog;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
public class CatalogController {
    private final EventRepository events;
    private final SeatRepository seats;

    public CatalogController(EventRepository events, SeatRepository seats) {
        this.events = events;
        this.seats = seats;
    }

    @GetMapping("/api/events")
    public List<EventResponse> listEvents() {
        return events.findAll().stream()
                .map(event -> new EventResponse(event.getId(), event.getName(), event.getVenue()))
                .toList();
    }

    @GetMapping("/api/events/{id}/seats")
    public List<SeatResponse> listSeats(@PathVariable("id") Long id){
        if (!events.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        return seats.findByEvent_IdOrderByLabelAsc(id).stream()
                .map(seat -> new SeatResponse(seat.getId(), seat.getLabel()))
                .toList();
    }

}
