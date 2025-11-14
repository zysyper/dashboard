package com.example.demo.repository;


import com.example.demo.model.entity.RecordEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface RecordRepository extends JpaRepository<RecordEntity, Long> {
// TODO: add custom queries as needed (e.g., findByNegaraAndPeriodeBetween...)
}