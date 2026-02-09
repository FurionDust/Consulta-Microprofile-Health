package com.programacion.distribuida.recommend.servicios;

import com.programacion.distribuida.recommend.dtos.BookRecDto;

import java.util.List;

public interface BookAiService {
    List<BookRecDto> recomendar (String title);
}
