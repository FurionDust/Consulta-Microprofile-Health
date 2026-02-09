package com.programacion.distribuida.customers.dto;

import com.programacion.distribuida.customers.db.PurchaseOrder;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@Builder
public class CustomerDto {

    private Integer id;

    private String name;

    private String email;

    private List<PurchaseOrderDto> purchaseOrders;
}
