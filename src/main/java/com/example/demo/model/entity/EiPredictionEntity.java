package com.example.demo.model.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "ei_predictions")
public class EiPredictionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "kode_hs", nullable = false)
    private String kodeHs;

    @Column(name = "negara", nullable = false)
    private String negara;

    @Column(name = "periode", nullable = false)
    private String periode;

    @Column(name = "jenis", nullable = false)
    private String jenis;

    @Column(name = "satuan", nullable = false)
    private String satuan;

    @Column(name = "nilai_prediksi", nullable = false)
    private Double nilaiPrediksi;

    @Column(name = "r2", nullable = false)
    private Double r2;

    // ====== getter & setter ======
    public Long getId() {
        return id;
    }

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