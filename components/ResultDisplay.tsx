
import React, { useState } from 'react';
import { GeminiResponse } from '../types';
import SourceSnippet from './SourceSnippet';
import ThumbsUpIcon from './icons/ThumbsUpIcon';
import ThumbsDownIcon from './icons/ThumbsDownIcon';

interface ResultDisplayProps {
  result: GeminiResponse;
}

const ConfidenceBadge: React.FC<{ confidence: 'High' | 'Medium' | 'Low' }> = ({ confidence }) => {
    const confidenceStyles = {
        High: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
        Medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
        Low: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    };
    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${confidenceStyles[confidence]}`}>
            {confidence} Confidence
        </span>
    );
};


const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
    const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 animate-fade-in">
            <div className="flex justify-between items-start">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Answer</h2>
                <ConfidenceBadge confidence={result.confidence} />
            </div>

            <div className="prose prose-sm dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                {result.shortAnswer.split('\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
            </div>
            
            <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Evidence</h3>
                <div className="mt-3 space-y-3">
                    {result.evidence.length > 0 ? (
                        result.evidence.map((evi, index) => <SourceSnippet key={index} evidence={evi} />)
                    ) : (
                        <p className="text-sm text-gray-500 dark:text-gray-400">No specific evidence snippets were identified in the documents.</p>
                    )}
                </div>
            </div>

            <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Suggested Follow-ups</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                    {result.followUpSuggestions.map((suggestion, index) => (
                        <button key={index} className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-sm text-gray-800 dark:text-gray-200 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                            {suggestion}
                        </button>
                    ))}
                </div>
            </div>

             <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-end gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Was this answer helpful?</span>
                <button 
                    onClick={() => setFeedback('up')}
                    className={`p-2 rounded-full transition-colors ${feedback === 'up' ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                >
                    <ThumbsUpIcon className="w-5 h-5" />
                </button>
                 <button 
                    onClick={() => setFeedback('down')}
                    className={`p-2 rounded-full transition-colors ${feedback === 'down' ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                >
                    <ThumbsDownIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default ResultDisplay;
