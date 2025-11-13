
import React, { useState, useCallback } from 'react';
import { UploadedFile } from '../types';
import UploadIcon from './icons/UploadIcon';
import FileIcon from './icons/FileIcon';

interface FileUploadProps {
  onFilesChange: (files: UploadedFile[]) => void;
  disabled: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFilesChange, disabled }) => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = useCallback((incomingFiles: FileList) => {
    if (disabled) return;
    const newFiles: UploadedFile[] = [];
    const filePromises: Promise<void>[] = [];

    Array.from(incomingFiles).forEach(file => {
      // For this example, we'll only read .txt files to simulate RAG context
      if (file.type === 'text/plain') {
        const reader = new FileReader();
        const promise = new Promise<void>((resolve, reject) => {
          reader.onload = (e) => {
            newFiles.push({
              id: `${file.name}-${Date.now()}`,
              name: file.name,
              content: e.target?.result as string,
              type: file.type,
            });
            resolve();
          };
          reader.onerror = reject;
          reader.readAsText(file);
        });
        filePromises.push(promise);
      } else {
        // For non-txt files, we'll just add them to the list without content
        newFiles.push({
            id: `${file.name}-${Date.now()}`,
            name: file.name,
            content: `(Content of ${file.type} is not readable in this demo)`,
            type: file.type,
        });
      }
    });

    Promise.all(filePromises).then(() => {
        const updatedFiles = [...files, ...newFiles];
        setFiles(updatedFiles);
        onFilesChange(updatedFiles);
    }).catch(error => {
        console.error("Error reading files:", error);
    });

  }, [files, onFilesChange, disabled]);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
        handleFiles(e.target.files);
    }
  };

  const removeFile = (fileId: string) => {
    const updatedFiles = files.filter(f => f.id !== fileId);
    setFiles(updatedFiles);
    onFilesChange(updatedFiles);
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <label htmlFor="file-upload" className={`relative block w-full border-2 border-dashed rounded-lg p-12 text-center cursor-pointer ${isDragging ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-300 dark:border-gray-600'} hover:border-gray-400 dark:hover:border-gray-500 transition-colors`}>
        <div
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="absolute inset-0"
        ></div>
        <div className="flex flex-col items-center justify-center">
            <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
            <span className="mt-2 block text-sm font-medium text-gray-900 dark:text-gray-200">
                Drag and drop files, or click to upload
            </span>
            <p className="text-xs text-gray-500 dark:text-gray-400">TXT, PDF, DOCX, etc. (Demo reads .txt only)</p>
        </div>
        <input id="file-upload" name="file-upload" type="file" multiple className="sr-only" onChange={handleFileChange} disabled={disabled} />
      </label>

      {files.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Uploaded Documents</h3>
          <ul className="mt-2 divide-y divide-gray-200 dark:divide-gray-700 border border-gray-200 dark:border-gray-700 rounded-md">
            {files.map(file => (
              <li key={file.id} className="flex items-center justify-between py-3 pl-3 pr-4 text-sm">
                <div className="flex-1 flex items-center">
                  <FileIcon className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                  <span className="ml-2 flex-1 w-0 truncate text-gray-700 dark:text-gray-300">{file.name}</span>
                </div>
                <div className="ml-4 flex-shrink-0">
                  <button
                    onClick={() => removeFile(file.id)}
                    className="font-medium text-red-600 hover:text-red-500 disabled:opacity-50"
                    disabled={disabled}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
