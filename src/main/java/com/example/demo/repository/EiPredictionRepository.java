package com.example.demo.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import com.example.demo.model.entity.EiPredictionEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EiPredictionRepository extends JpaRepository<EiPredictionEntity, Long> {
    // /api/prediksi?kodeHs=62019300

    Page<EiPredictionEntity> findByKodeHs(String kodeHs, Pageable pageable);

    Page<EiPredictionEntity> findByNegara(String negara, Pageable pageable);

    Page<EiPredictionEntity> findByKodeHsAndNegara(String kodeHs, String negara, Pageable pageable);
}