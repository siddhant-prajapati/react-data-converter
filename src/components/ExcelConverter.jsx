import React, { useState } from 'react';
import * as XLSX from 'xlsx';

const ExcelConverter = () => {
  const [jsonData, setJsonData] = useState(null);
  const [csvData, setCsvData] = useState(null);

  const uploadFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      const data = new Uint8Array(event.target.result);
      const workbook = XLSX.read(data, { type: 'array' });

      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      const json = XLSX.utils.sheet_to_json(worksheet);
      setJsonData(json);

      const csv = XLSX.utils.sheet_to_csv(worksheet);
      setCsvData(csv);
    };

    reader.readAsArrayBuffer(file);
  };

  const downloadJson = () => {
    const fileName = window.prompt("Enter file name for JSON:", "data");
    if (!fileName) return;

    const blob = new Blob([JSON.stringify(jsonData, null, 2)], {
      type: 'application/json',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${fileName}.json`;
    link.click();
  };

  const downloadCsv = () => {
    const fileName = window.prompt("Enter file name for CSV:", "data");
    if (!fileName) return;

    const blob = new Blob([csvData], { type: 'text/csv' });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${fileName}.csv`;
    link.click();
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Upload Excel File</h2>
      <input type="file" accept=".xlsx, .xls" onChange={uploadFile} />

      {jsonData && (
        <>
          <h3>JSON Output</h3>
          <div
            style={{
              textAlign: 'left',
              justifyContent: 'center',
              display: 'flex',
            }}
          >
            <pre>{JSON.stringify(jsonData, null, 2)}</pre>
          </div>
        </>
      )}

      {csvData && (
        <>
          <h3>CSV Output</h3>
          <textarea rows={10} cols={80} value={csvData} readOnly />
        </>
      )}

      {(jsonData || csvData) && (
        <div style={{ marginTop: '20px' }}>
          {jsonData && (
            <button onClick={downloadJson} style={{ marginRight: '10px' }}>
              Download JSON
            </button>
          )}
          {csvData && (
            <button onClick={downloadCsv}>
              Download CSV
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ExcelConverter;
