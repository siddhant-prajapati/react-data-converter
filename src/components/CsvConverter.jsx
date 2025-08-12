import React, { useState } from 'react';
import * as XLSX from 'xlsx';

const CsvConverter = () => {
    const [jsonData, setJsonData] = useState(null);
    const [excelData, setExcelData] = useState(null);

    const uploadFile = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();

        reader.onload = (event) => {
            try {
                const data = new Uint8Array(event.target.result);
                const workbook = XLSX.read(data, { type: 'array' });

                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];

                const json = XLSX.utils.sheet_to_json(worksheet);
                setJsonData(json);
                setExcelData(json); // Reuse for Excel download
            } catch (error) {
                alert("Invalid CSV file!");
            }
        };

        reader.readAsArrayBuffer(file);
    };

    const downloadExcel = () => {
        const fileName = window.prompt("Enter name of Excel file:", "data");
        if (!fileName) return;

        const worksheet = XLSX.utils.json_to_sheet(excelData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

        XLSX.writeFile(workbook, `${fileName}.xlsx`);
    };

    const downloadJSON = () => {
        const fileName = window.prompt("Enter name of JSON file:", "data");
        if (!fileName) return;

        const blob = new Blob([JSON.stringify(jsonData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `${fileName}.json`;
        link.click();
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Upload CSV File</h2>
            <input type="file" accept=".csv" onChange={uploadFile} />

            {jsonData && (
                <>
                    <h3>Parsed JSON Data</h3>
                    <div
                        style={{
                            textAlign: 'left',
                            justifyContent: 'center',
                            display: 'flex',
                        }}
                    >
                        <pre style={{ background: '#f5f5f5', padding: '10px' }}>
                            {JSON.stringify(jsonData, null, 2)}
                        </pre>
                    </div>
                </>
            )}

            {jsonData && (
                <div style={{ marginTop: '20px' }}>
                    <button onClick={downloadExcel} style={{ marginRight: '10px' }}>
                        Download Excel
                    </button>
                    <button onClick={downloadJSON}>
                        Download JSON
                    </button>
                </div>
            )}
        </div>
    );
};

export default CsvConverter;
