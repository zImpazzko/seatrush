package com.seatrush.backend.catalog;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;


import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(CatalogController.class)
public class CatalogControllerTest {
    @Autowired
    MockMvc mvc;

    @MockitoBean
    EventRepository events;

    @MockitoBean
    SeatRepository seats;

    @Test
    void emptyCatalogReturnsEmptyArray() throws Exception {
        when(events.findAll()).thenReturn(List.of());
        mvc.perform(get("/api/events"))
                .andExpect(status().isOk())
                .andExpect(content().json("[]"));
    }

    @Test
    void catalogReturnsEvents() throws Exception {
        Event event = mock(Event.class);
        when(event.getId()).thenReturn(3L);
        when(event.getName()).thenReturn("Jazz Night");
        when(event.getVenue()).thenReturn("Odesa");
        when(events.findAll()).thenReturn(List.of(event));

        String expectedJson = """
        [{"id":3,"name":"Jazz Night","venue":"Odesa"}]
        """;
        mvc.perform(get("/api/events"))
                .andExpect(status().isOk())
                .andExpect(content().json(expectedJson));
    }

    @Test
    void seatsForUnknownEventReturnsNotFound() throws Exception{
        when(events.existsById(999999L)).thenReturn(false);
        mvc.perform(get("/api/events/999999/seats"))
                .andExpect(status().isNotFound());
        verify(events).existsById(999999L);
    }
}
