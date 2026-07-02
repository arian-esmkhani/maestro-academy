package Harmonia.service;

public enum ProductType {
    BOOKS("BOOKS"),
    INSTRUMENT("INSTRUMENT"),
    ALL("ALL");

    private final String value;

    ProductType(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }

    public static ProductType fromValue(String value) {
        for (ProductType type : values()) {
            if (type.value.equalsIgnoreCase(value)) {
                return type;
            }
        }
        throw new IllegalArgumentException("Invalid ProductType: " + value);
    }
}
