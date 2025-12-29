package com.example.demo.service.util;

import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.usermodel.Row;

import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

public class HeaderUtil {

    // mapping nama header menjadi index kolom (lower-case, trimmed)
    public static Map<String, Integer> buildIndex(Row row) {
        Map<String, Integer> idx = new HashMap<>();

        for (int i = 0; i < row.getLastCellNum(); i++) {
            Cell c = row.getCell(i);
            if (c == null)
                continue;

            String header = c.getStringCellValue().trim().toLowerCase(Locale.ROOT);

            // Normalisasi semua header yang mungkin muncul
            idx.put(header, i);
        }
        return idx;
    }

    public static boolean hasRequired(Map<String, Integer> map) {
        return map.containsKey("kode hs")
                && map.containsKey("negara")
                && map.containsKey("pelabuhan")
                && map.containsKey("tahun")
                && map.containsKey("bulan")
                && map.containsKey("unit");
    }

    public static String getCellString(Cell cell) {
        if (cell == null)
            return null;

        switch (cell.getCellType()) {
            case STRING:
                return cell.getStringCellValue().trim();
            case NUMERIC:
                return String.valueOf((long) cell.getNumericCellValue());
            case BLANK:
                return null;
            default:
                return cell.toString().trim();
        }
    }

    public static String getCsvValue(String[] row, Integer index) {
        if (index == null)
            return null;
        if (index < 0 || index >= row.length)
            return null;
        return row[index] != null ? row[index].trim() : null;
    }

    public static Map<String, Integer> buildHeaderIndex(String[] header) {
        Map<String, Integer> map = new HashMap<>();
        for (int i = 0; i < header.length; i++) {
            String name = normalize(header[i]);
            if (name != null && !name.isEmpty()) {
                map.put(name, i);
            }
        }
        alias(map);
        return map;
    }

    private static void alias(Map<String, Integer> map) {
        // pastikan kunci standar tersedia jika versi lain muncul
        setIfAbsent(map, "kode hs", idx(map, "kode_hs", "hs", "hs code", "hs_code"));
        setIfAbsent(map, "negara", idx(map, "country"));
        setIfAbsent(map, "pelabuhan", idx(map, "port"));
        setIfAbsent(map, "tahun", idx(map, "year"));
        setIfAbsent(map, "bulan", idx(map, "month", "bulan (angka)", "bulan (nama)"));
        setIfAbsent(map, "unit", idx(map, "satuan"));
    }

    private static Integer idx(Map<String, Integer> map, String... keys) {
        for (String k : keys)
            if (map.containsKey(k))
                return map.get(k);
        return null;
    }

    private static void setIfAbsent(Map<String, Integer> map, String key, Integer idx) {
        if (!map.containsKey(key) && idx != null)
            map.put(key, idx);
    }

    private static String normalize(String s) {
        if (s == null)
            return null;
        return s.trim().toLowerCase(Locale.ROOT).replace(' ', ' ');
    }

}