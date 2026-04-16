sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("exceluploadapp.controller.View1", {

        onInit: function () {
            // Initialization (optional)
        },

        onUpload: function () {

            var oFileUploader = this.byId("fileUploader");
            var file = oFileUploader.oFileUpload.files[0];

            // Check if file selected
            if (!file) {
                MessageToast.show("Please select a file");
                return;
            }

            var reader = new FileReader();

            reader.onload = async (e) => {

                // Convert file to byte array
                var arrayBuffer = e.target.result;
                var byteArray = Array.from(new Uint8Array(arrayBuffer));

                try {
                 
                    let response = await fetch(
                        "https://port44625-workspaces-ws-0shli.us10.trial.applicationstudio.cloud.sap/odata/v4/upload/uploadFile",
                        {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify({
                                file: byteArray
                            })
                        }
                    );

                    let result = await response.text();

                    // Success message
                    MessageToast.show("Upload Success: " + result);

                } catch (error) {
                    console.error(error);
                    MessageToast.show("Upload Failed");
                }
            };

            // Read file as binary
            reader.readAsArrayBuffer(file);
        }

    });
});