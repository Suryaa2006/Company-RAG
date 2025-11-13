
import React, { useState } from 'react';
import { GeminiResponse, UploadedFile } from '../types';
import { getAnswerFromDocuments } from '../services/geminiService';
import ResultDisplay from './ResultDisplay';
import Spinner from './icons/Spinner';

interface ChatInterfaceProps {
  files: UploadedFile[];
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ files, isLoading, setIsLoading }) => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<GeminiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || files.length === 0 || isLoading) return;

    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await getAnswerFromDocuments(query, files);
      setResult(response);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const isSubmitDisabled = files.length === 0 || !query.trim() || isLoading;

  return (
    <div className="w-full max-w-3xl mx-auto mt-8">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={files.length > 0 ? "Ask a question about your documents..." : "Please upload documents to begin"}
          disabled={files.length === 0 || isLoading}
          className="w-full pl-4 pr-28 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all dark:text-white"
        />
        <button
          type="submit"
          disabled={isSubmitDisabled}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
        >
          Ask
        </button>
      </form>

      <div className="mt-6">
        {isLoading && <Spinner />}
        {error && <div className="text-center p-4 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-lg">{error}</div>}
        {result && <ResultDisplay result={result} />}
        {!isLoading && !result && !error && (
            <div className="text-center text-gray-500 dark:text-gray-400 p-8">
                <h3 className="text-lg font-medium">Ready to assist</h3>
                <p>Upload your documents and ask a question to get started.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default ChatInterface;
