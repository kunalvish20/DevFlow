import { useState, useEffect } from 'react';
import "prismjs/themes/prism-tomorrow.css";
import Editor from "react-simple-code-editor";
import prism from "prismjs";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from 'axios';
import '../App.css';

const TerminalEditor = () => {
  const [code, setCode] = useState(`function sum() {\n  return 1 + 1;\n}`);
  const [review, setReview] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    prism.highlightAll();
  }, []);

  async function reviewCode() {
    setLoading(true);
    setReview(''); // Clear previous review
    
    try {
      const response = await axios.post('http://localhost:3000/ai/get-review', { code });
      setReview(response.data);
    } catch (error) {
      setReview('Error: Failed to get AI review. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex flex-col md:flex-row h-screen bg-[#0f1117] text-white font-mono">
      {/* Left Editor Panel */}
      <div className="md:w-1/2 w-full p-4 flex flex-col">
        <h2 className="text-xl font-bold mb-2 text-cyan-400">Your Code</h2>
        <div className="flex-1 bg-[#1e1e1e] rounded-md shadow-lg overflow-auto p-2 border border-gray-700">
          <Editor
            value={code}
            onValueChange={(code) => setCode(code)}
            highlight={(code) =>
              prism.highlight(code, prism.languages.javascript, "javascript")
            }
            padding={14}
            style={{
              fontFamily: '"Fira Code", monospace',
              fontSize: 14,
              color: "#fff",
              backgroundColor: "#1e1e1e",
              minHeight: "350px",
            }}
          />
        </div>
        <button
          onClick={reviewCode}
          disabled={loading}
          className="mt-4 self-start bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold px-4 py-2 rounded-md transition"
        >
          {loading ? '⏳ Reviewing...' : '🔍 Review Code'}
        </button>
      </div>

      {/* Right Review Panel */}
      <div className="md:w-1/2 w-full p-4 bg-[#121417] border-l border-gray-800 overflow-auto">
        <h2 className="text-xl font-bold mb-2 text-green-400">AI Code Review</h2>
        <div className="bg-[#1b1e24] rounded-md p-4 shadow-inner text-sm min-h-[200px]">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-full">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400 mb-4"></div>
              <p className="text-green-400 text-center">Analyzing your code...</p>
              <p className="text-gray-400 text-sm mt-2">This may take a few seconds</p>
            </div>
          ) : review ? (
            <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
          ) : (
            <div className="text-gray-400 text-center">
              <p>Your AI code review will appear here</p>
              <p className="text-sm mt-2">Click "Review Code" to get started</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default TerminalEditor;
