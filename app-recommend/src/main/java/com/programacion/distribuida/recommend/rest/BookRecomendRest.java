package com.programacion.distribuida.recommend.rest;

import com.programacion.distribuida.recommend.dtos.BookRecDto;
import com.programacion.distribuida.recommend.servicios.BookAiService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(path = "/recommend")
public class BookRecomendRest {

    final BookAiService bookAiService;

    public BookRecomendRest(BookAiService bookAiService) {
        this.bookAiService = bookAiService;
    }

    @GetMapping
    public List<BookRecDto> recomendar (@RequestParam(name = "title") String title) {
        return bookAiService.recomendar(title);
    }
}
