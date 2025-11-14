package com.example.demo.controller;

import com.example.demo.model.dto.UploadResult;
import com.example.demo.service.UploadService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api") // semua endpoint di controller ini diawali /api
public class UploadController {

    private final UploadService uploadService;

    public UploadController(UploadService uploadService) {
        this.uploadService = uploadService;
    }

    // endpoint: POST /api/upload
    @PostMapping("/upload")
    public ResponseEntity<UploadResult> upload(@RequestParam("file") MultipartFile file,
                                               @RequestParam("jenis") String jenis,
                                               @RequestParam("satuan") String satuan) {

        UploadResult result = uploadService.process(file, jenis, satuan);
        return ResponseEntity.ok(result);
    }
}
