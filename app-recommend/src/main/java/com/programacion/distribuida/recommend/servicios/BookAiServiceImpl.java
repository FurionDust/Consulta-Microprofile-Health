package com.programacion.distribuida.recommend.servicios;


import com.programacion.distribuida.recommend.dtos.BookRecDto;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class BookAiServiceImpl implements BookAiService{

    private final ChatClient chatClient;

    public BookAiServiceImpl(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    public List<BookRecDto> recomendar (String title){
        String prompText ="""
            Recomienda 2 libros para alguien que le interesa {titulo}.
            Devuelve exclusivamente un JSON con el siguiente formato:
            [
                \\{
                   "titulo": "..",
                   "isbn": "...",
                   "editorial": "...",
                   "descripcion": "..."
                }
            ]
            No agregues texto explicativo ni texto adicional.
            """;
        ;
        return chatClient.prompt()
                .user(promptUserSpec -> promptUserSpec
                        .text(prompText)
                        .param("titulo", title))
                .call()
                .entity(new ParameterizedTypeReference<List<BookRecDto>>() {
                });
    }
}
