
import React, { useState, useCallback } from 'react';
import { generateDocumentation } from './services/geminiService';
import { EXAMPLE_METADATA } from './constants';
import { SparkleIcon, CopyIcon, ClipboardCheckIcon, FileTextIcon, LoadingIcon } from './components/Icons';

const App: React.FC = () => {
  const [metadataInput, setMetadataInput] = useState<string>('');
  const [generatedDoc, setGeneratedDoc] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState<boolean>(false);

  const handleGenerate = useCallback(async () => {
    if (!metadataInput.trim()) {
      setError('Please paste your Tableau metadata into the text area.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedDoc('');

    try {
      const documentation = await generateDocumentation(metadataInput);
      setGeneratedDoc(documentation);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(`Failed to generate documentation: ${err.message}`);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [metadataInput]);

  const handleCopy = useCallback(() => {
    if (generatedDoc) {
      navigator.clipboard.writeText(generatedDoc).then(() => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      });
    }
  }, [generatedDoc]);

  const loadExample = () => {
    setMetadataInput(EXAMPLE_METADATA);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 lg:p-8 flex flex-col">
      <header className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-500">
          Tableau AI Documentation Generator
        </h1>
        <p className="text-slate-400 mt-2 max-w-2xl mx-auto">
          Paste your Tableau workbook metadata below and let AI create comprehensive, professional documentation in seconds.
        </p>
      </header>

      <main className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="flex flex-col bg-slate-800/50 rounded-lg border border-slate-700 shadow-lg">
          <div className="p-4 border-b border-slate-700 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-slate-200">Input Metadata</h2>
            <button
              onClick={loadExample}
              className="px-3 py-1.5 text-sm font-medium text-sky-300 bg-sky-900/50 border border-sky-700 rounded-md hover:bg-sky-900 transition-colors"
            >
              Load Example
            </button>
          </div>
          <div className="flex-grow p-4">
            <textarea
              value={metadataInput}
              onChange={(e) => setMetadataInput(e.target.value)}
              placeholder="Paste your summarized Tableau workbook metadata here..."
              className="w-full h-full min-h-[400px] bg-slate-900 text-slate-300 p-4 rounded-md border border-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow resize-none"
            />
          </div>
          <div className="p-4 border-t border-slate-700">
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 text-lg font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:bg-indigo-800 disabled:cursor-not-allowed transition-all transform hover:scale-105 disabled:scale-100"
            >
              {isLoading ? (
                <>
                  <LoadingIcon />
                  Generating...
                </>
              ) : (
                <>
                  <SparkleIcon />
                  Generate Documentation
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="flex flex-col bg-slate-800/50 rounded-lg border border-slate-700 shadow-lg">
          <div className="p-4 border-b border-slate-700 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-slate-200">Generated Documentation (Markdown)</h2>
            {generatedDoc && (
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-emerald-300 bg-emerald-900/50 border border-emerald-700 rounded-md hover:bg-emerald-900 transition-colors"
              >
                {copySuccess ? <ClipboardCheckIcon /> : <CopyIcon />}
                {copySuccess ? 'Copied!' : 'Copy'}
              </button>
            )}
          </div>
          <div className="flex-grow p-4 overflow-auto">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-400">
                <LoadingIcon className="w-12 h-12 mb-4" />
                <p className="text-lg font-medium">Analyzing metadata and building docs...</p>
                <p className="text-sm">This may take a moment.</p>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center h-full text-red-400 bg-red-900/20 rounded-md p-4">
                <p>{error}</p>
              </div>
            ) : generatedDoc ? (
              <pre className="whitespace-pre-wrap bg-slate-900 p-4 rounded-md text-slate-300 text-sm leading-relaxed overflow-x-auto">
                <code>{generatedDoc}</code>
              </pre>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-500">
                <FileTextIcon />
                <p className="mt-4 text-lg">Your documentation will appear here</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
