package com.example.demo.model.dto;


import java.util.ArrayList;
import java.util.List;


public class UploadResult {
private long durationMs;
private boolean success;


private List<String> errorsSample = new ArrayList<>();


public long getDurationMs() { return durationMs; }
public void setDurationMs(long durationMs) { this.durationMs = durationMs; }


public List<String> getErrorsSample() { return errorsSample; }
public void setErrorsSample(List<String> errorsSample) { this.errorsSample = errorsSample; }

public void setSuccess(boolean success) {
    this.success = success;}

public boolean isSuccess() {
    return success;}
}