package com.example.demo.service;

import com.example.demo.model.dto.RecordResponse;
import com.example.demo.model.entity.RecordEntity;
import com.example.demo.repository.RecordRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RecordQueryService {

    private final RecordRepository recordRepository;

    public RecordQueryService(RecordRepository recordRepository) {
        this.recordRepository = recordRepository;
    }

    public Page<RecordResponse> search(String produk,
                                       String negara,
                                       String pelabuhan,
                                       String periodeStart,
                                       String periodeEnd,
                                       Pageable pageable) {

        // Parsing parameter periodeStart dan periodeEnd ke YearMonth
        YearMonth tmpStart = null;
        YearMonth tmpEnd = null;
        DateTimeFormatter ymFmt = DateTimeFormatter.ofPattern("yyyy-MM");

        try {
            if (periodeStart != null && !periodeStart.isBlank()) {
                tmpStart = YearMonth.parse(periodeStart, ymFmt);
            }
            if (periodeEnd != null && !periodeEnd.isBlank()) {
                tmpEnd = YearMonth.parse(periodeEnd, ymFmt);
            }
        } catch (Exception ignore) {
            // abaikan parsing error
        }

        final YearMonth ymStart = tmpStart;
        final YearMonth ymEnd = tmpEnd;

        // Ambil semua data dulu (nanti bisa dioptimasi dengan query DB)
        List<RecordEntity> allRecords = recordRepository.findAll();

        // Filter manual
        List<RecordEntity> filtered = allRecords.stream()
                .filter(r -> produk == null || produk.isBlank() ||
                        (r.getProduk() != null && r.getProduk().toLowerCase().contains(produk.toLowerCase())))
                .filter(r -> negara == null || negara.isBlank() ||
                        (r.getNegara() != null && r.getNegara().toLowerCase().contains(negara.toLowerCase())))
                .filter(r -> pelabuhan == null || pelabuhan.isBlank() ||
                        (r.getPelabuhan() != null && r.getPelabuhan().toLowerCase().contains(pelabuhan.toLowerCase())))
                .filter(r -> {
                    if (ymStart == null && ymEnd == null) return true;
                    String p = r.getPeriode(); // contoh: "2025-11"
                    if (p == null || p.isBlank()) return false;
                    try {
                        YearMonth ym = YearMonth.parse(p, ymFmt);
                        if (ymStart != null && ym.isBefore(ymStart)) return false;
                        if (ymEnd != null && ym.isAfter(ymEnd)) return false;
                        return true;
                    } catch (Exception e) {
                        return false;
                    }
                })
                .collect(Collectors.toList());

        // Jika unpaged (?all=true)
        if (pageable == null || !pageable.isPaged()) {
            List<RecordResponse> content = filtered.stream()
                    .map(RecordResponse::fromEntity)
                    .collect(Collectors.toList());
            return new PageImpl<>(content);
        }

        // Pagination normal
        int start = (int) pageable.getOffset();
        int end = Math.min(start + pageable.getPageSize(), filtered.size());

        List<RecordResponse> content = filtered.subList(Math.min(start, end), end)
                .stream()
                .map(RecordResponse::fromEntity)
                .collect(Collectors.toList());

        return new PageImpl<>(content, pageable, filtered.size());
    }
}
