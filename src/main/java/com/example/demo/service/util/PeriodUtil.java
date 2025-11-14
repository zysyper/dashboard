package com.example.demo.service.util;

import java.util.HashMap;
import java.util.Map;

public class PeriodUtil {
    private static final Map<String, Integer> MONTHS = new HashMap<>();
    static {
        // Indonesia full & short
        MONTHS.put("januari", 1);
        MONTHS.put("jan", 1);
        MONTHS.put("februari", 2);
        MONTHS.put("feb", 2);
        MONTHS.put("maret", 3);
        MONTHS.put("mar", 3);
        MONTHS.put("april", 4);
        MONTHS.put("apr", 4);
        MONTHS.put("mei", 5);
        MONTHS.put("juni", 6);
        MONTHS.put("jun", 6);
        MONTHS.put("juli", 7);
        MONTHS.put("jul", 7);
        MONTHS.put("agustus", 8);
        MONTHS.put("agu", 8);
        MONTHS.put("september", 9);
        MONTHS.put("sep", 9);
        MONTHS.put("oktober", 10);
        MONTHS.put("okt", 10);
        MONTHS.put("november", 11);
        MONTHS.put("nov", 11);
        MONTHS.put("desember", 12);
        MONTHS.put("des", 12);

        // English support (optional)
        MONTHS.put("january", 1);
        MONTHS.put("jan", 1);
        MONTHS.put("february", 2);
        MONTHS.put("feb", 2);
        MONTHS.put("march", 3);
        MONTHS.put("mar", 3);
        MONTHS.put("april", 4);
        MONTHS.put("apr", 4);
        MONTHS.put("may", 5);
        MONTHS.put("june", 6);
        MONTHS.put("jun", 6);
        MONTHS.put("july", 7);
        MONTHS.put("jul", 7);
        MONTHS.put("august", 8);
        MONTHS.put("aug", 8);
        MONTHS.put("september", 9);
        MONTHS.put("sep", 9);
        MONTHS.put("october", 10);
        MONTHS.put("oct", 10);
        MONTHS.put("november", 11);
        MONTHS.put("nov", 11);
        MONTHS.put("december", 12);
        MONTHS.put("dec", 12);
    }

// Ambil angka tahun di mana pun ada 4 digit pertama (mis. "2024", "2024 ", "2024.0")
public static Integer parseYear(String s) {
    if (s == null) return null;
    String t = s.trim();
    // cari 4 digit berurutan
    java.util.regex.Matcher m = java.util.regex.Pattern.compile("(\\d{4})").matcher(t);
    if (m.find()) return Integer.parseInt(m.group(1));
    return null;
}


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
}