import React, { useState } from 'react';
import * as XLSX from 'xlsx';

const JsonConverter = () => {
    const [excelData, setExcelData] = useState(null);
    const [csvData, setCsvData] = useState(null);

    const uploadFile = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = (event) => {
            try {
                const jsonText = new TextDecoder().decode(event.target.result);
                const json = JSON.parse(jsonText); // Convert text to JSON

                setExcelData(json);

                // Convert JSON to CSV
                const worksheet = XLSX.utils.json_to_sheet(json);
                const csv = XLSX.utils.sheet_to_csv(worksheet);
                setCsvData(csv);

            } catch (error) {
                alert('Invalid JSON file!');
            }
        }

        reader.readAsArrayBuffer(file);

    };


    const downloadCSV = () => {
        const fileName = window.prompt("Enter name of csv file:", "data")

        if (!fileName) return;

        const blob = new Blob([csvData], { type : 'text/csv'});
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `${fileName}.csv`;
        link.click();
    }

    const downloadExcel = () => {
        const fileName = window.prompt("Enter name of excel file:", "data")

        if (!fileName) return;

        const worksheet = XLSX.utils.json_to_sheet(excelData);
        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
        XLSX.writeFile(workbook, `${fileName}.xlsx`);
    }

    return (
        <div style={{ padding: '20px' }}>
            <h2>Upload JSON File</h2>
            <input type="file" accept=".json" onChange={uploadFile} />

            {excelData && (
                <>
                <h3>JSON Data</h3>
                <div
                    style={{
                    textAlign: 'left',
                    justifyContent: 'center',
                    display: 'flex',
                    }}
                >
                    <pre style={{ textAlign: 'left', background: '#f5f5f5', padding: '10px' }}>
                        {JSON.stringify(excelData, null, 2)}
                    </pre>    
                </div>
                </>
            )}

            {excelData && (
                <div style={{ marginTop: '20px' }}>
                <button onClick={downloadCSV} style={{ marginRight: '10px' }}>
                    Download CSV
                </button>
                <button onClick={downloadExcel}>
                    Download Excel
                </button>
                </div>
            )}
        </div>
    )
}

export default JsonConverter
