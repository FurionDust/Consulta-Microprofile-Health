package com.programacion.distribuida.customers.rest;

import com.programacion.distribuida.customers.db.Customer;
import com.programacion.distribuida.customers.dto.CustomerDto;
import com.programacion.distribuida.customers.dto.PurchaseOrderDto;
import com.programacion.distribuida.customers.repo.CustomersRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/customers", produces = MediaType.APPLICATION_JSON_VALUE)
@Transactional
@AllArgsConstructor
public class CustomerRestController {

    final CustomersRepository customersRepository;

    @GetMapping
    public List<CustomerDto> findAll() {
        return customersRepository.findAll()
                .stream()
                .map( it -> {

                    var purchaseOrders = it.getPurchaseOrders()
                            .stream()
                            .map( it2 -> {
                                return PurchaseOrderDto.builder()
                                        .id(it2.getId())
                                        .placedOn(it2.getPlacedOn())
                                        .total(it2.getTotal())
                                        .status(it2.getStatus())
                                        .build();
                            })
                            .toList();
                    return CustomerDto.builder()
                            .id(it.getId())
                            .name(it.getName())
                            .email(it.getEmail())
                            .purchaseOrders(purchaseOrders)
                            .build();
                })
                .toList();
    }
}
