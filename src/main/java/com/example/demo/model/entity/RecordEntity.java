package com.example.demo.model.entity;
import com.example.demo.model.enums.Jenis;
import com.example.demo.model.enums.Satuan;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.OffsetDateTime;


@Entity
@Table(name = "ei_records")
public class RecordEntity {


@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;


@Lob
private String produk;


@Column(nullable = false, length = 100)
private String negara;


@Column(nullable = false, length = 100)
private String pelabuhan;


@Column(length = 7) // format "YYYY-MM"
private String periode;


@Column(name = "unit", precision = 20, scale = 3, nullable = false)
private java.math.BigDecimal unit;


@Column(name = "uploaded_at", nullable = false)
private OffsetDateTime uploadedAt = OffsetDateTime.now();

@Enumerated(EnumType.STRING)
@Column(name = "jenis", nullable = false, length = 6)
private Jenis jenis;

@Enumerated(EnumType.STRING)
@Column(name = "satuan", nullable = false, length = 3)
private Satuan satuan;


// --- getters & setters ---
public Long getId() { return id; }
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

public Jenis getJenis() { return jenis; }
public void setJenis(Jenis jenis) { this.jenis = jenis; }

public Satuan getSatuan() { return satuan; }
public void setSatuan(Satuan satuan) { this.satuan = satuan; }

public OffsetDateTime getUploadedAt() { return uploadedAt; }
public void setUploadedAt(OffsetDateTime uploadedAt) { this.uploadedAt = uploadedAt; }
public void setPeriode(LocalDate periode2) {
    // TODO Auto-generated method stub
    throw new UnsupportedOperationException("Unimplemented method 'setPeriode'");
}
}