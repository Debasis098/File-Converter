import React, { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';

const FileConverter = () => {
  const params = useParams();
  const formatFromURL = params?.format;
  const defaultFormat = 'pdf-docx';
  const [file, setFile] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [conversionType, setConversionType] = useState(formatFromURL || defaultFormat);

  useEffect(() => {
    if (formatFromURL) {
      setConversionType(formatFromURL);
    }
  }, [formatFromURL]);

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      const uploadedFile = acceptedFiles[0];
      setFile(uploadedFile);
      setDownloadUrl(URL.createObjectURL(uploadedFile));
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
  });

  const handleDownload = () => {
    if (downloadUrl && file) {
      const a = document.createElement('a');
      a.href = downloadUrl;
      const extension = conversionType.split('-')[1];
      a.download = `${file.name.split('.')[0]}_converted.${extension}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' bytes';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(2) + ' KB';
    else return (bytes / 1048576).toFixed(2) + ' MB';
  };

  const isFullPage = !!params?.format;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className={`w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-background ${isFullPage ? 'min-h-screen' : ''}`}
      id='converter'
    >
      <h1 className="text-font text-5xl font-bold tracking-tight leading-tight text-center mb-5">
        <span className='text-primary'>Effortless</span> File Conversion <br /> in Seconds
      </h1>

      <div className="bg-card-background backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-border">
        <div className="bg-gradient-to-r from-extra-primary to-primary p-6 border-b border-border">
          <h2 className="text-3xl font-bold text-font">File Converter</h2>
          <p className="text-white text-xl mt-1">Upload and convert your files</p>
        </div>

        <div className="p-6">
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl py-20 px-10 text-center cursor-pointer transition-all duration-300 mb-6 ${
              isDragActive
                ? 'border-border bg-card-background'
                : 'border-border hover:border-primary bg-another-background'
            }`}
          >
            <input {...getInputProps()} />
            <div className="space-y-3">
              <svg className="mx-auto h-12 w-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
              {file ? (
                <p className="text-sm text-white">File uploaded successfully</p>
              ) : isDragActive ? (
                <p className="text-sm text-font">Drop your file here</p>
              ) : (
                <>
                  <p className="text-2xl text-font">Drag & drop your file here</p>
                  <button className="mt-2 text-xl text-font hover:text-white font-medium">
                    or browse files
                  </button>
                </>
              )}
            </div>
          </div>

          {file && (
            <div className="bg-zinc-800/50 rounded-lg p-4 mb-6 border border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-extra-primary p-2 rounded-lg">
                    <svg className="w-5 h-5 text-font" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white truncate max-w-xs">{file.name}</p>
                    <p className="text-xs text-zinc-400">{formatFileSize(file.size)}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setFile(null);
                    setDownloadUrl(null);
                  }}
                  className="text-red-400 hover:text-red-300 p-1 rounded-full hover:bg-red-900/20 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {file && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-zinc-300 mb-3">Conversion Options</h3>
              <div className="relative">
                <select
                  value={conversionType}
                  onChange={(e) => setConversionType(e.target.value)}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent pr-10"
                >
                  <option value="pdf-docx">PDF to DOCX</option>
                  <option value="docx-pdf">DOCX to PDF</option>
                  <option value="ppt-pdf">PPT to PDF</option>
                  <option value="pdf-ppt">PDF to PPT</option>
                  <option value="jpg-png">JPG to PNG</option>
                  <option value="png-jpg">PNG to JPG</option>
                  <option value="txt-pdf">TXT to PDF</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-font" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          )}

          {file && (
            <div className="pt-2">
              <button
                onClick={handleDownload}
                className="w-full bg-gradient-to-r from-extra-primary to-primary hover:from-primary hover:to-extra-primary text-black font-medium py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-blue-500/20 flex items-center justify-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>Download Converted File</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default FileConverter;
