package com.example.demo.model.dto;


public class RowError {
private final int rowNumber;
private final String field;
private final String message;


public RowError(int rowNumber, String field, String message) {
this.rowNumber = rowNumber;
this.field = field;
this.message = message;
}


public int getRowNumber() { return rowNumber; }
public String getField() { return field; }
public String getMessage() { return message; }
}