package com.example.demo.repository;

import com.example.demo.model.entity.RecordEntity;
import com.example.demo.model.enums.Jenis;
import com.example.demo.model.enums.Satuan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Set;

@Repository
public interface RecordRepository extends JpaRepository<RecordEntity, Long> {

    // Dipakai untuk fitur MERGE:
    // Ambil semua data berdasarkan periode yang terdapat dalam file upload
    List<RecordEntity> findByPeriodeIn(Set<String> periodes);

    // OPTIONAL — jika mau cek data unik secara direct
    RecordEntity findByProdukAndNegaraAndPelabuhanAndPeriodeAndJenisAndSatuan(
            String produk,
            String negara,
            String pelabuhan,
            String periode,
            Jenis jenis,
            Satuan satuan);

}
