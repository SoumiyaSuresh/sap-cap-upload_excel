namespace my.upload;

entity Products {
  key ID    : UUID;
  name      : String;
  price     : Decimal(10,2);
  quantity  : Integer;
}

entity UploadErrors {
  key ID        : UUID;
  rowNumber     : Integer;
  errorMessage  : String;
  rawData       : String;
}