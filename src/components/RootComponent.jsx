import React, { useEffect, useState } from 'react'

const RootComponent = () => {
    const [dragActive, setDragActive] = useState(false);

    useEffect(() => {
        console.log(`Drag active value : ${dragActive}`);
    },[dragActive])


    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        const file = e.dataTransfer.files[0];
        
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(true);
    };

    const handleDragLeave = () => {
        setDragActive(false);
    };

    const handleInputChange = (e) => {
        const file = e.target.files[0];
        
        if (file) {
            // handleFile(file);
            console.log(file.type);
        }

    };

    return (
        <div className='file-header'>
            <h1>File Converter</h1>
            <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                style={{
                    border: '2px dashed #aaa',
                    borderRadius: '10px',
                    padding: '40px',
                    textAlign: 'center',
                    backgroundColor: dragActive ? '#f0f8ff' : '#fafafa',
                    transition: 'background-color 0.2s ease',
                    marginBottom: '10px',
                }}
            >
                {dragActive
                    ? <p>Drop your CSV file here</p>
                    : <p>Drag & drop your CSV file here or click to select</p>}
                <input
                    type="file"
                    accept=".csv"
                    onChange={handleInputChange}
                    style={{
                        opacity: 0,
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        cursor: 'pointer',
                    }}
                />
            </div>

        </div>
    )
}

export default RootComponent
