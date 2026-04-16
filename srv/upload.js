const cds = require('@sap/cds');
const csv = require('csv-parser');
const { Readable } = require('stream');

module.exports = cds.service.impl(function () {

  const { Products, UploadErrors } = this.entities;

  this.on('uploadFile', async (req) => {

    const buffer = Buffer.from(req.data.file);
    const stream = Readable.from(buffer);

    let valid = [];
    let errors = [];
    let row = 0;

    return new Promise((resolve, reject) => {

      stream.pipe(csv())
        .on('data', (data) => {
          row++;

          try {
            if (!data.name) throw "Name missing";
            if (isNaN(data.price) || data.price <= 0) throw "Invalid price";
            if (isNaN(data.quantity)) throw "Invalid quantity";

            valid.push({
              ID: cds.utils.uuid(),
              name: data.name,
              price: Number(data.price),
              quantity: Number(data.quantity)
            });

          } catch (err) {
            errors.push({
              ID: cds.utils.uuid(),
              rowNumber: row,
              errorMessage: err,
              rawData: JSON.stringify(data)
            });
          }
        })
        .on('end', async () => {

          if (valid.length) await INSERT.into(Products).entries(valid);
          if (errors.length) await INSERT.into(UploadErrors).entries(errors);

          resolve(`Success: ${valid.length}, Failed: ${errors.length}`);
        })
        .on('error', reject);
    });

  });

});