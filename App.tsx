
import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import ChatInterface from './components/ChatInterface';
import { UploadedFile } from './types';

function App() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleFilesChange = (newFiles: UploadedFile[]) => {
    setFiles(newFiles);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-center text-gray-900 dark:text-white">
            CompanyDoc Assistant
          </h1>
          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-1">
            Your RAG-powered Q&A partner for internal documents
          </p>
        </div>
      </header>
      <main className="py-8 px-4">
        <FileUpload onFilesChange={handleFilesChange} disabled={isLoading} />
        <ChatInterface files={files} isLoading={isLoading} setIsLoading={setIsLoading} />
      </main>
    </div>
  );
}

export default App;
