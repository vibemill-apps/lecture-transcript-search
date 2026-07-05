"use client";

import { useRef, useState } from "react";
import type { TranscriptSegment } from "@/lib/data";

interface VideoTranscriptPaneProps {
  videoUrl: string | null;
  segments: TranscriptSegment[];
  isProcessing: boolean;
  error: string | null;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onFileUpload: (file: File) => void;
  onJumpToTimestamp: (timestamp: number) => void;
  onClear: () => void;
}

export function VideoTranscriptPane({
  videoUrl,
  segments,
  isProcessing,
  error,
  searchQuery,
  onSearchChange,
  onFileUpload,
  onJumpToTimestamp,
  onClear,
}: VideoTranscriptPaneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [highlighted, setHighlighted] = useState<Set<string>>(new Set());

  const toggleHighlight = (id: string) => {
    setHighlighted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const exportMarkdown = () => {
    const lines = segments.map(
      (s) => `${highlighted.has(s.id) ? "**" : ""}[${formatTime(s.timestamp)}] ${s.text}${highlighted.has(s.id) ? "**" : ""}`
    );
    const blob = new Blob([lines.join("\n")], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transcript.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredSegments = searchQuery
    ? segments.filter((s) =>
        s.text.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : segments;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
      {/* Upload area */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <input
          ref={fileInputRef}
          type="file"
          accept="video/mp4,video/mov,video/webm"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onFileUpload(file);
          }}
        />
        <div className="flex gap-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium flex items-center gap-2"
            disabled={isProcessing}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            {isProcessing ? "Processing..." : "Upload Lecture Video"}
          </button>
          {videoUrl && (
            <button
              onClick={onClear}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm"
            >
              Clear
            </button>
          )}
        </div>
        {error && (
          <p className="mt-2 text-sm text-red-600">{error}</p>
        )}
      </div>

      {/* Two-pane layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 h-[600px]">
        {/* Video pane */}
        <div className="bg-black relative">
          {videoUrl ? (
            <video
              src={videoUrl}
              controls
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400 text-sm">
              Upload a video to begin
            </div>
          )}
        </div>

        {/* Transcript pane */}
        <div className="flex flex-col border-l border-gray-200 dark:border-gray-700">
          {/* Search bar */}
          <div className="p-3 border-b border-gray-200 dark:border-gray-700">
            <input
              type="text"
              placeholder="Search transcript..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Segments list */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {isProcessing ? (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mr-3"></div>
                Transcribing...
              </div>
            ) : filteredSegments.length === 0 ? (
              <div className="text-center text-gray-500 text-sm py-10">
                {segments.length === 0
                  ? "No transcript yet. Upload a video."
                  : "No segments match your search."}
              </div>
            ) : (
              filteredSegments.map((seg) => (
                <div
                  key={seg.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    highlighted.has(seg.id)
                      ? "bg-yellow-100 dark:bg-yellow-900 border border-yellow-300 dark:border-yellow-700"
                      : "bg-gray-50 dark:bg-gray-750 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                  onClick={() => onJumpToTimestamp(seg.timestamp)}
                >
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 whitespace-nowrap mt-0.5">
                      {formatTime(seg.timestamp)}
                    </span>
                    <p className="text-sm flex-1">{seg.text}</p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleHighlight(seg.id);
                      }}
                      className={`p-1 rounded ${
                        highlighted.has(seg.id)
                          ? "text-yellow-600"
                          : "text-gray-400 hover:text-yellow-600"
                      }`}
                      title={highlighted.has(seg.id) ? "Remove highlight" : "Highlight"}
                    >
                      <svg className="w-4 h-4" fill={highlighted.has(seg.id) ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Copy / Export */}
          {segments.length > 0 && (
            <div className="p-3 border-t border-gray-200 dark:border-gray-700 flex gap-2">
              <button
                onClick={() => {
                  const text = segments.map((s) => `[${formatTime(s.timestamp)}] ${s.text}`).join("\n");
                  navigator.clipboard.writeText(text);
                }}
                className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs hover:bg-green-700 transition-colors"
              >
                Copy Transcript
              </button>
              <button
                onClick={exportMarkdown}
                className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs hover:bg-blue-700 transition-colors"
              >
                Export MD
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}
