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

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.math.BigDecimal;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.regex.Pattern;
import java.util.regex.Matcher;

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

        if (file == null || file.isEmpty()) {
            result.getErrorsSample().add("File kosong.");
            result.setSuccess(false);
            result.setDurationMs(System.currentTimeMillis() - t0);
            return result;
        }

        Jenis jenis;
        Satuan satuan;

        try {
            jenis = Jenis.valueOf(jenisStr.toUpperCase(Locale.ROOT));
            satuan = Satuan.valueOf(satuanStr.toUpperCase(Locale.ROOT));
        } catch (Exception e) {
            result.getErrorsSample().add("Parameter enum tidak valid.");
            result.setSuccess(false);
            result.setDurationMs(System.currentTimeMillis() - t0);
            return result;
        }

        List<RecordEntity> records = new ArrayList<>();
        try {
            String filename = file.getOriginalFilename().toLowerCase(Locale.ROOT);

            if (filename.endsWith(".xlsx")) {
                parseXlsxFast(file, jenis, satuan, records, result);
            } else if (filename.endsWith(".csv")) {
                parseCsv(file, jenis, satuan, records, result);
            } else {
                result.getErrorsSample().add("Format tidak didukung.");
            }

        } catch (Exception e) {
            result.getErrorsSample().add("Gagal memproses file: " + e.getMessage());
        }

        if (!records.isEmpty())
            recordRepository.saveAll(records);

        result.setSuccess(result.getErrorsSample().isEmpty());
        result.setDurationMs(System.currentTimeMillis() - t0);
        return result;
    }

    // =============== XLSX SUPER FAST ===============
    private void parseXlsxFast(
            MultipartFile file,
            Jenis jenis,
            Satuan satuan,
            List<RecordEntity> out,
            UploadResult result) throws Exception {

        try (InputStream in = file.getInputStream();
                Workbook workbook = WorkbookFactory.create(in)) {

            Sheet sheet = workbook.getSheetAt(0);
            Iterator<Row> it = sheet.rowIterator();
            if (!it.hasNext()) {
                result.getErrorsSample().add("Header kosong.");
                return;
            }

            Row headerRow = it.next();
            Map<String, Integer> idx = HeaderUtil.buildIndex(headerRow);
            if (!HeaderUtil.hasRequired(idx)) {
                result.getErrorsSample().add("Header wajib tidak lengkap.");
                return;
            }

            Map<String, CellCoord> mergedMap = buildMergedLookup(sheet);

            int rowNum = 1;
            while (it.hasNext()) {
                rowNum++;
                Row row = it.next();

                try {
                    String kodeHs = fastGet(sheet, row, idx.get("kode hs"), mergedMap);
                    String negara = fastGet(sheet, row, idx.get("negara"), mergedMap);
                    String pelabuhan = fastGet(sheet, row, idx.get("pelabuhan"), mergedMap);
                    String tahunStr = fastGet(sheet, row, idx.get("tahun"), mergedMap);
                    String bulanStr = fastGet(sheet, row, idx.get("bulan"), mergedMap);
                    String unitStr = fastGet(sheet, row, idx.get("unit"), mergedMap);

                    buildEntity(kodeHs, negara, pelabuhan,
                            tahunStr, bulanStr, unitStr,
                            rowNum, jenis, satuan, result)
                            .ifPresent(out::add);
                } catch (Exception ignore) {
                    result.getErrorsSample().add("Baris " + rowNum + " gagal dibaca.");
                }
            }
        }
    }

    private static class CellCoord {
        int row;
        int col;

        CellCoord(int r, int c) {
            row = r;
            col = c;
        }
    }

    private Map<String, CellCoord> buildMergedLookup(Sheet sheet) {
        Map<String, CellCoord> map = new HashMap<>();
        for (var range : sheet.getMergedRegions()) {
            int r0 = range.getFirstRow();
            int c0 = range.getFirstColumn();
            CellCoord src = new CellCoord(r0, c0);

            for (int r = range.getFirstRow(); r <= range.getLastRow(); r++) {
                for (int c = range.getFirstColumn(); c <= range.getLastColumn(); c++) {
                    map.put(r + "_" + c, src);
                }
            }
        }
        return map;
    }

    private String fastGet(Sheet sheet, Row row, int col, Map<String, CellCoord> lookup) {
        String key = row.getRowNum() + "_" + col;
        CellCoord cc = lookup.get(key);
        if (cc != null) {
            Row r = sheet.getRow(cc.row);
            if (r != null)
                return HeaderUtil.getCellString(r.getCell(cc.col));
        }
        return HeaderUtil.getCellString(row.getCell(col));
    }

    // =============== CSV PARSER ===============
    private void parseCsv(
            MultipartFile file,
            Jenis jenis,
            Satuan satuan,
            List<RecordEntity> out,
            UploadResult result) throws Exception {

        try (BufferedReader br = new BufferedReader(new InputStreamReader(file.getInputStream()))) {

            String headerLine = br.readLine();
            if (headerLine == null) {
                result.getErrorsSample().add("CSV kosong.");
                return;
            }

            String[] headers = headerLine.split(",");
            Map<String, Integer> idx = new HashMap<>();
            for (int i = 0; i < headers.length; i++) {
                idx.put(headers[i].trim().toLowerCase(), i);
            }

            if (!HeaderUtil.hasRequired(idx)) {
                result.getErrorsSample().add("Header CSV tidak lengkap.");
                return;
            }

            String line;
            int rowNum = 1;

            while ((line = br.readLine()) != null) {
                rowNum++;
                String[] cols = line.split(",", -1);

                try {
                    String kodeHs = cols[idx.get("kode hs")];
                    String negara = cols[idx.get("negara")];
                    String pelabuhan = cols[idx.get("pelabuhan")];
                    String tahunStr = cols[idx.get("tahun")];
                    String bulanStr = cols[idx.get("bulan")];
                    String unitStr = cols[idx.get("unit")];

                    buildEntity(kodeHs, negara, pelabuhan,
                            tahunStr, bulanStr, unitStr,
                            rowNum, jenis, satuan, result)
                            .ifPresent(out::add);

                } catch (Exception e) {
                    result.getErrorsSample().add("CSV baris " + rowNum + " error.");
                }
            }
        }
    }

    // =============== Build Entity (tanpa perubahan besar) ===============
    private Optional<RecordEntity> buildEntity(
            String kodeHs, String negara, String pelabuhan,
            String tahunStr, String bulanStr, String unitStr,
            int rowNum, Jenis jenis, Satuan satuan,
            UploadResult result) {

        if (kodeHs == null || kodeHs.isBlank())
            return Optional.empty();

        int tahun;
        try {
            tahun = Integer.parseInt(tahunStr.trim());
            if (tahunStr.trim().length() != 4)
                return Optional.empty();
        } catch (Exception e) {
            return Optional.empty();
        }

        Integer bulan = parseMonth(bulanStr);
        if (bulan == null)
            return Optional.empty();

        YearMonth ym = YearMonth.of(tahun, bulan);
        String periode = ym.format(YM_FMT);

        BigDecimal unit = null;
        if (unitStr != null && !unitStr.isBlank()) {
            try {
                unit = new BigDecimal(unitStr.replace(",", "").trim());
            } catch (Exception e) {
                return Optional.empty();
            }
        }

        RecordEntity x = new RecordEntity();
        x.setProduk(kodeHs.trim());
        x.setNegara(negara == null ? null : negara.trim());
        x.setPelabuhan(pelabuhan == null ? null : pelabuhan.trim());
        x.setPeriode(periode);
        x.setUnit(unit);
        x.setJenis(jenis);
        x.setSatuan(satuan);

        return Optional.of(x);
    }

    public static Integer parseMonth(String s) {
        if (s == null)
            return null;

        String t = s.trim().toLowerCase();

        t = t.replaceAll("\\[[^\\]]*\\]", "").trim();

        Matcher m = Pattern.compile("^(\\d{1,2})\\b").matcher(t);
        if (m.find()) {
            int mm = Integer.parseInt(m.group(1));
            if (mm >= 1 && mm <= 12)
                return mm;
        }

        String[] p = t.split("\\s+");
        if (p.length == 0)
            return null;

        Map<String, Integer> M = Map.ofEntries(
                Map.entry("januari", 1), Map.entry("jan", 1),
                Map.entry("februari", 2), Map.entry("feb", 2),
                Map.entry("maret", 3), Map.entry("mar", 3),
                Map.entry("april", 4), Map.entry("apr", 4),
                Map.entry("mei", 5),
                Map.entry("juni", 6), Map.entry("jun", 6),
                Map.entry("juli", 7), Map.entry("jul", 7),
                Map.entry("agustus", 8), Map.entry("agu", 8),
                Map.entry("september", 9), Map.entry("sep", 9),
                Map.entry("oktober", 10), Map.entry("okt", 10),
                Map.entry("november", 11), Map.entry("nov", 11),
                Map.entry("desember", 12), Map.entry("des", 12));

        return M.getOrDefault(p[0], null);
    }

}
