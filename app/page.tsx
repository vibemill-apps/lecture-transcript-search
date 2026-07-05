"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { VideoTranscriptPane } from "@/lib/components/VideoTranscriptPane";
import { LectureLibrary } from "@/lib/components/LectureLibrary";
import { processTranscription } from "@/lib/data";
import type { TranscriptSegment, LectureEntry } from "@/lib/data";

export default function HomePage() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [segments, setSegments] = useState<TranscriptSegment[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [library, setLibrary] = useState<LectureEntry[]>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("lectureLibrary");
      if (stored) {
        try { return JSON.parse(stored); } catch {}
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("lectureLibrary", JSON.stringify(library));
  }, [library]);

  const handleFileUpload = useCallback((file: File) => {
    setVideoFile(file);
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    setSegments([]);
    setError(null);
    setIsProcessing(true);
    // Simulate transcription processing
    setTimeout(() => {
      const result = processTranscription(file.name);
      setSegments(result);
      setIsProcessing(false);
      const entry: LectureEntry = {
        id: Date.now().toString(),
        name: file.name,
        date: new Date().toISOString(),
        duration: "45:00",
      };
      setLibrary((prev) => [entry, ...prev.slice(0, 19)]);
    }, 1500);
  }, []);

  const handleJumpToTimestamp = useCallback((timestamp: number) => {
    const videoEl = document.querySelector("video");
    if (videoEl) {
      videoEl.currentTime = timestamp;
      videoEl.play();
    }
  }, []);

  return (
    <main className="min-h-screen bg-gray-51 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
          <div>
            <h1 className="text-xl font-bold">LectureTranscript</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Convert lecture recordings to searchable, timestamped transcripts instantly
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <VideoTranscriptPane
              videoUrl={videoUrl}
              segments={segments}
              isProcessing={isProcessing}
              error={error}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onFileUpload={handleFileUpload}
              onJumpToTimestamp={handleJumpToTimestamp}
              onClear={() => {
                setVideoUrl(null);
                setVideoFile(null);
                setSegments([]);
                setSearchQuery("");
              }}
            />
          </div>
          <div className="lg:col-span-1">
            <LectureLibrary
              library={library}
              onSelect={(entry) => {
                // In a real app, would load the saved transcript
                // For now, just show a placeholder
                setSegments([]);
                setVideoUrl(null);
                setSearchQuery("");
              }}
              onDelete={(id) => {
                setLibrary((prev) => prev.filter((e) => e.id !== id));
              }}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
