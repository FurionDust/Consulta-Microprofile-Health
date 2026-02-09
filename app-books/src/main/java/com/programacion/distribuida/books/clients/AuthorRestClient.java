package com.programacion.distribuida.books.clients;

import com.programacion.distribuida.books.dto.AuthorDto;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import org.eclipse.microprofile.faulttolerance.Fallback;
import org.eclipse.microprofile.faulttolerance.Retry;
import org.eclipse.microprofile.rest.client.inject.RegisterRestClient;

import java.util.List;

@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@Path("/authors")
@RegisterRestClient(baseUri = "stork://authors-api")
public interface AuthorRestClient {
    @GET
    @Path("/find/{isbn}")
    @Retry(maxRetries = 2, delay = 100)
    @Fallback(fallbackMethod = "findByBookFallBack")
    List<AuthorDto> findByBook(@PathParam("isbn") String isbn);


    default List<AuthorDto> findByBookFallBack(@PathParam("isbn") String isbn){
        var dto = new AuthorDto();
        dto.setId(0);
        dto.setName("notFound");
        return List.of(dto);
    }
}
