package com.programacion.distribuida.recommend;

import com.programacion.distribuida.recommend.servicios.BookAiService;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class AppRecommendMain {

    public static void main(String[] args) {
        SpringApplication.run(AppRecommendMain.class, args);
    }

    @Bean
    public CommandLineRunner run(ChatModel model, BookAiService bookAiService)
    {
        return(String... args)->{
            System.out.println(model);

            var res = bookAiService.recomendar("Spring In action");

            System.out.println(res);
        };

    }
}
