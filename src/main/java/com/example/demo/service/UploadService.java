package com.example.demo.service;

import com.example.demo.model.dto.UploadResult;
import com.example.demo.model.entity.RecordEntity;
import com.example.demo.model.enums.Jenis;
import com.example.demo.model.enums.Satuan;
import com.example.demo.repository.RecordRepository;
import com.example.demo.service.util.HeaderUtil;
import com.example.demo.service.util.PeriodUtil;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.math.BigDecimal;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
public class UploadService {

    private final RecordRepository recordRepository;

    private static final DateTimeFormatter YM_FMT = DateTimeFormatter.ofPattern("yyyy-MM");

    public UploadService(RecordRepository recordRepository) {
        this.recordRepository = recordRepository;
    }

    public UploadResult process(MultipartFile file, String jenisStr, String satuanStr) {
        long t0 = System.currentTimeMillis();
        UploadResult result = new UploadResult();

       // ===== 1. Validasi file =====
        if (file == null || file.isEmpty()) {
            result.getErrorsSample().add("File kosong atau tidak ada.");
            result.setSuccess(false);
            result.setDurationMs(System.currentTimeMillis() - t0);
            return result;
        }

        // ===== 2. Parse enum jenis & satuan =====
        Jenis jenis;
        Satuan satuan;

        try {
            jenis = Jenis.valueOf(jenisStr.toUpperCase(Locale.ROOT));
        } catch (Exception e) {
            result.getErrorsSample().add("Parameter 'jenis' tidak valid. Harus EXPORT atau IMPORT.");
            result.setSuccess(false);
            result.setDurationMs(System.currentTimeMillis() - t0);
            return result;
        }

        try {
            satuan = Satuan.valueOf(satuanStr.toUpperCase(Locale.ROOT));
        } catch (Exception e) {
            result.getErrorsSample().add("Parameter 'satuan' tidak valid. Harus USD atau KG.");
            result.setSuccess(false);
            result.setDurationMs(System.currentTimeMillis() - t0);
            return result;
        }

        List<RecordEntity> records = new ArrayList<>();

        try {
            String filename = Optional.ofNullable(file.getOriginalFilename()).orElse("").toLowerCase(Locale.ROOT);

            if (filename.endsWith(".xlsx")) {
                parseXlsx(file, jenis, satuan, records, result);
            } else if (filename.endsWith(".csv")) {
                // TODO: implementasi parsing CSV kalau nanti dibutuhkan
                result.getErrorsSample().add("Parsing CSV belum diimplementasikan.");
                result.setSuccess(false);
                result.setDurationMs(System.currentTimeMillis() - t0);
                return result;
            } else {
                result.getErrorsSample().add("Tipe file tidak dikenal. Harus .xlsx atau .csv.");
                result.setSuccess(false);
                result.setDurationMs(System.currentTimeMillis() - t0);
                return result;
            }
        } catch (Exception e) {
            result.getErrorsSample().add("Gagal memproses file: " + e.getMessage());
            result.setSuccess(false);
            result.setDurationMs(System.currentTimeMillis() - t0);
            return result;
        }

        // ===== 3. Simpan ke database =====
        if (!records.isEmpty()) {
            recordRepository.saveAll(records);
        }

        result.setSuccess(result.getErrorsSample().isEmpty());
        result.setDurationMs(System.currentTimeMillis() - t0);
        return result;
    }

    // =========================================================
    // ===============  PARSING XLSX  ==========================
    // =========================================================

    private void parseXlsx(MultipartFile file,
                           Jenis jenis,
                           Satuan satuan,
                           List<RecordEntity> out,
                           UploadResult result) throws Exception {

        try (InputStream in = file.getInputStream();
             Workbook workbook = WorkbookFactory.create(in)) {

            Sheet sheet = workbook.getSheetAt(0);
            Iterator<Row> it = sheet.rowIterator();

            if (!it.hasNext()) {
                result.getErrorsSample().add("Sheet kosong, tidak ada header.");
                return;
            }

             // ----- header -----
            Row headerRow = it.next();
            Map<String, Integer> idx = HeaderUtil.buildIndex(headerRow); // pastikan HeaderUtil punya method ini

            if (!HeaderUtil.hasRequired(idx)) { // pastikan HeaderUtil.hasRequired(...) ada
                result.getErrorsSample().add("Header tidak lengkap. Wajib: Kode HS, Negara, Pelabuhan, Tahun, Bulan, Unit");
                return;
            }

            int rowNum = 1; // human readable (mulai setelah header)

            while (it.hasNext()) {
                Row row = it.next();
                rowNum++;

                try {
                    String kodeHs = HeaderUtil.getCellString(row, idx.get("kode hs"));
                    String negara = HeaderUtil.getCellString(row, idx.get("negara"));
                    String pelabuhan = HeaderUtil.getCellString(row, idx.get("pelabuhan"));
                    String tahunStr = HeaderUtil.getCellString(row, idx.get("tahun"));
                    String bulanStr = HeaderUtil.getCellString(row, idx.get("bulan"));
                    String unitStr = HeaderUtil.getCellString(row, idx.get("unit"));

                    Optional<RecordEntity> maybe = buildEntity(
                            kodeHs,
                            negara,
                            pelabuhan,
                            tahunStr,
                            bulanStr,
                            unitStr,
                            rowNum,
                            jenis,
                            satuan,
                            result
                    );

                    maybe.ifPresent(out::add);

                } catch (Exception ex) {
                    result.getErrorsSample().add(
                            "Baris " + rowNum + ": Gagal proses baris: " + ex.getMessage()
                    );
                }
            }
        }
    }

    // =========================================================
    // ===============  BUILD ENTITY PER BARIS  ================
    // =========================================================

    private Optional<RecordEntity> buildEntity(String kodeHs,
                                               String negara,
                                               String pelabuhan,
                                               String tahunStr,
                                               String bulanStr,
                                               String unitStr,
                                               int rowNum,
                                               Jenis jenis,
                                               Satuan satuan,
                                               UploadResult result) {

        // --- Validasi minimal ---
        if (kodeHs == null || kodeHs.isBlank()) {
            result.getErrorsSample().add("Baris " + rowNum + ": Kode HS kosong, baris di-skip.");
            return Optional.empty();
        }

        // Tahun harus 4 digit
        int tahun;
        try {
            tahun = Integer.parseInt(tahunStr.trim());
            if (tahunStr.trim().length() != 4) {
                throw new IllegalArgumentException("format tahun harus 4 digit");
            }
        } catch (Exception e) {
            result.getErrorsSample().add("Baris " + rowNum + ": Tahun tidak valid (" + tahunStr + ")");
            return Optional.empty();
        }

          // Bulan: bisa berisi "1", "01", atau string lain seperti "[01-01]" -> ambil saja bulan numeriknya
        int bulan;
        try {
            bulan = parseMonth(bulanStr);
        } catch (Exception e) {
            result.getErrorsSample().add("Baris " + rowNum + ": Bulan tidak valid (" + bulanStr + ")");
            return Optional.empty();
        }

        YearMonth ym = YearMonth.of(tahun, bulan);
        String periode = ym.format(YM_FMT); // YYYY-MM

        // Unit -> BigDecimal
        BigDecimal unit = null;
        try {
            if (unitStr != null && !unitStr.isBlank()) {
                String normalized = unitStr.replace(",", "").trim();
                unit = new BigDecimal(normalized);
            }
        } catch (Exception e) {
            result.getErrorsSample().add("Baris " + rowNum + ": Unit tidak valid (" + unitStr + ")");
            return Optional.empty();
        }
RecordEntity entity = new RecordEntity();
        entity.setProduk(kodeHs.trim());
        entity.setNegara(normalizeName(negara));
        entity.setPelabuhan(normalizeName(pelabuhan));
        entity.setPeriode(periode);
        entity.setUnit(unit);

        // set enum dari parameter
        entity.setJenis(jenis);
        entity.setSatuan(satuan);

        return Optional.of(entity);
    }

    // =========================================================
    // ================= HELPER FUNCTIONS ======================
    // =========================================================

    public static Integer parseMonth(String s) {
    if (s == null) return null;
    String t = s.trim().toLowerCase(java.util.Locale.ROOT);

    // 1) buang apapun di dalam [ ... ]  → "[31] Oktober" => "Oktober"
    t = t.replaceAll("\\[[^\\]]*\\]", "").trim();

    // 2) jika diawali angka 1-12, pakai itu → "10 - Oktober" => 10
    java.util.regex.Matcher m = java.util.regex.Pattern.compile("^(\\d{1,2})\\b").matcher(t);
    if (m.find()) {
        int mm = Integer.parseInt(m.group(1));
        if (mm >= 1 && mm <= 12) return mm;
    }

    // 3) jika berupa nama bulan, ambil kata pertama → "oktober" => 10
    String[] parts = t.split("\\s+");
    if (parts.length > 0) {
        String word = parts[0];
        java.util.Map<String,Integer> M = new java.util.HashMap<>();
        M.put("januari",1); M.put("jan",1);
        M.put("februari",2); M.put("feb",2);
        M.put("maret",3); M.put("mar",3);
        M.put("april",4); M.put("apr",4);
        M.put("mei",5);
        M.put("juni",6); M.put("jun",6);
        M.put("juli",7); M.put("jul",7);
        M.put("agustus",8); M.put("agu",8);
        M.put("september",9); M.put("sep",9);
        M.put("oktober",10); M.put("okt",10);
        M.put("november",11); M.put("nov",11);
        M.put("desember",12); M.put("des",12);
        // (opsional dukung english)
        M.put("january",1); M.put("february",2); M.put("march",3); M.put("april",4); M.put("may",5);
        M.put("june",6); M.put("july",7); M.put("august",8); M.put("september",9);
        M.put("october",10); M.put("november",11); M.put("december",12);

        Integer mm = M.get(word);
        if (mm != null) return mm;
    }
    return null;
}


    private String normalizeName(String v) {
        if (v == null) return null;
        String trimmed = v.trim();
        if (trimmed.isEmpty()) return null;
        return trimmed;
    }
}