package com.example.demo.controller;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import com.example.demo.model.dto.PredictionDto;
import com.example.demo.model.entity.EiPredictionEntity;
import com.example.demo.repository.EiPredictionRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/prediksi")
public class EiPredictionController {

    private final EiPredictionRepository repository;

    public EiPredictionController(EiPredictionRepository repository) {
        this.repository = repository;
    }

    // Contoh: /api/prediksi atau /api/prediksi?kodeHs=62019300
    @GetMapping
    public List<PredictionDto> getPrediksi(
            @RequestParam(required = false) String kodeHs,
            @RequestParam(required = false) String negara,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size) {
        // kalau ada filter → pakai pagination
        if ((kodeHs != null && !kodeHs.isBlank()) ||
                (negara != null && !negara.isBlank())) {

            Pageable pageable = PageRequest.of(page, size);

            Page<EiPredictionEntity> resultPage;

            // filter kodeHs + negara
            if (kodeHs != null && !kodeHs.isBlank()
                    && negara != null && !negara.isBlank()) {

                resultPage = repository.findByKodeHsAndNegara(kodeHs, negara, pageable);

                // filter kodeHs saja
            } else if (kodeHs != null && !kodeHs.isBlank()) {

                resultPage = repository.findByKodeHs(kodeHs, pageable);

                // filter negara saja
            } else {

                resultPage = repository.findByNegara(negara, pageable);
            }

            return resultPage.getContent().stream()
                    .map(e -> new PredictionDto(
                            e.getKodeHs(),
                            e.getNegara(),
                            e.getPeriode(),
                            e.getJenis(),
                            e.getSatuan(),
                            e.getNilaiPrediksi(),
                            e.getR2()))
                    .toList();
        }

        // ❗ TANPA FILTER → kembalikan SEMUA DATA (NO PAGINATION)
        List<EiPredictionEntity> all = repository.findAll();

        return all.stream()
                .map(e -> new PredictionDto(
                        e.getKodeHs(),
                        e.getNegara(),
                        e.getPeriode(),
                        e.getJenis(),
                        e.getSatuan(),
                        e.getNilaiPrediksi(),
                        e.getR2()))
                .toList();
    }
}