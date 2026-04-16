using my.upload as db from '../db/data/schema';

service UploadService {
  entity Products as projection on db.Products;
  entity UploadErrors as projection on db.UploadErrors;

  action uploadFile(file : LargeBinary) returns String;
}  