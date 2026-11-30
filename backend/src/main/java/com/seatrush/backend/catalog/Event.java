package com.seatrush.backend.catalog;

import jakarta.persistence.*;

@Entity
@Table(name = "events")
public class Event {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String venue;

    public String getName() {
        return name;
    }

    public String getVenue(){
        return venue;
    }

    public Long getId() {
        return id;
    }
}
