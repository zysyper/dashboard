package com.example.demo.model.dto;

public class PredictionDto {

    private String kodeHs;
    private String negara;
    private String jenis;
    private String satuan;
    private String periode;
    private Double nilaiPrediksi;
    private Double r2;

    public PredictionDto() {
    }

    public PredictionDto(String kodeHs,
            String negara,
            String jenis,
            String satuan,
            String periode,
            Double nilaiPrediksi,
            Double r2) {
        this.kodeHs = kodeHs;
        this.negara = negara;
        this.jenis = jenis;
        this.satuan = satuan;
        this.periode = periode;
        this.nilaiPrediksi = nilaiPrediksi;
        this.r2 = r2;
    }

    // getters & setters
    public String getKodeHs() {
        return kodeHs;
    }

    public void setKodeHs(String kodeHs) {
        this.kodeHs = kodeHs;
    }

    public String getNegara() {
        return negara;
    }

    public void setNegara(String negara) {
        this.negara = negara;
    }

    public String getPeriode() {
        return periode;
    }

    public void setPeriode(String periode) {
        this.periode = periode;
    }

    public String getJenis() {
        return jenis;
    }

    public void setJenis(String jenis) {
        this.jenis = jenis;
    }

    public String getSatuan() {
        return satuan;
    }

    public void setSatuan(String satuan) {
        this.satuan = satuan;
    }

    public Double getNilaiPrediksi() {
        return nilaiPrediksi;
    }

    public void setNilaiPrediksi(Double nilaiPrediksi) {
        this.nilaiPrediksi = nilaiPrediksi;
    }

    public Double getR2() {
        return r2;
    }

    public void setR2(Double r2) {
        this.r2 = r2;
    }
}