package com.example.demo.controller;

import com.example.demo.model.dto.RecordResponse;
import com.example.demo.service.RecordQueryService;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/records")
public class RecordController {

    private final RecordQueryService recordQueryService;

    public RecordController(RecordQueryService recordQueryService) {
        this.recordQueryService = recordQueryService;
    }

    // GET
    // /api/records?negara=&pelabuhan=&produk=&periodeStart=YYYY-MM&periodeEnd=YYYY-MM&page=0&size=50
    @GetMapping
    public Page<RecordResponse> list(
            @RequestParam(required = false) String produk,
            @RequestParam(required = false) String negara,
            @RequestParam(required = false) String pelabuhan,
            @RequestParam(required = false) String periodeStart,
            @RequestParam(required = false) String periodeEnd,
            @RequestParam(defaultValue = "false") boolean all,
            Pageable pageable) {

        if (all) {
            pageable = Pageable.unpaged();
        }

        return recordQueryService.search(produk, negara, pelabuhan, periodeStart, periodeEnd, pageable);
    }
}
