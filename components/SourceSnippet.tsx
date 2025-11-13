
import React from 'react';
import { Evidence } from '../types';
import FileIcon from './icons/FileIcon';

interface SourceSnippetProps {
  evidence: Evidence;
}

const SourceSnippet: React.FC<SourceSnippetProps> = ({ evidence }) => {
  return (
    <div className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
      <div className="flex items-center text-sm font-semibold text-gray-800 dark:text-gray-200">
        <FileIcon className="w-4 h-4 mr-2 text-gray-500 dark:text-gray-400" />
        <span>{evidence.filename}</span>
        <span className="mx-2 text-gray-400 dark:text-gray-500">|</span>
        <span className="text-gray-600 dark:text-gray-400">{evidence.citation}</span>
      </div>
      <blockquote className="mt-2 pl-3 border-l-4 border-blue-500 text-gray-600 dark:text-gray-400 italic">
        "{evidence.excerpt}"
      </blockquote>
    </div>
  );
};

export default SourceSnippet;
