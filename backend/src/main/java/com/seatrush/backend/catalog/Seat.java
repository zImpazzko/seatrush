package com.seatrush.backend.catalog;

import jakarta.persistence.*;

@Entity
@Table(name = "seats")
public class Seat {
    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Long id;
    private String label;
    @ManyToOne
    @JoinColumn(name = "event_id")
    private Event event;

    public String getLabel() {
        return label;
    }

    public Long getId() {
        return id;
    }
}
