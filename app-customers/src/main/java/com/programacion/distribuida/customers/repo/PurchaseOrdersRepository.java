package com.programacion.distribuida.customers.repo;


import com.programacion.distribuida.customers.db.PurchaseOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public interface PurchaseOrdersRepository  extends JpaRepository<PurchaseOrder, Integer> {
}
