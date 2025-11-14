package com.example.demo.model.dto;

import com.example.demo.model.entity.RecordEntity;
import java.math.BigDecimal;

public class RecordResponse {
private Long id;
private String produk;
private String negara;
private String pelabuhan;
private String periode; // YYYY-MM for display
private BigDecimal unit;
private String jenis;     // "EXPORT" / "IMPORT"
private String satuan;    // "USD" / "KG"

public long getId() { return id; }
public void setId(Long id) { this.id = id; }

public String getProduk() { return produk; }
public void setProduk(String produk) { this.produk = produk; }


public String getNegara() { return negara; }
public void setNegara(String negara) { this.negara = negara; }


public String getPelabuhan() { return pelabuhan; }
public void setPelabuhan(String pelabuhan) { this.pelabuhan = pelabuhan; }


public String getPeriode() { return periode; }
public void setPeriode(String periode) { this.periode = periode; }


public BigDecimal getUnit() { return unit; }
public void setUnit(BigDecimal unit) { this.unit = unit; }

public String getJenis() {
    return jenis;}

public void setJenis(String jenis) {
    this.jenis = jenis;}

public String getSatuan() {
    return satuan;}

public void setSatuan(String satuan) {
    this.satuan = satuan;}


public static RecordResponse fromEntity(RecordEntity e) {
    RecordResponse dto = new RecordResponse();
    dto.setId(e.getId());
    dto.setProduk(e.getProduk());
    dto.setNegara(e.getNegara());
    dto.setPelabuhan(e.getPelabuhan());
    dto.setPeriode(e.getPeriode());
    dto.setUnit(e.getUnit());
    dto.setJenis(e.getJenis() != null ? e.getJenis().name() : null);
    dto.setSatuan(e.getSatuan() != null ? e.getSatuan().name() : null);
    return dto;
}

}