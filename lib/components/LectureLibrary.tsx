"use client";

import type { LectureEntry } from "@/lib/data";

interface LectureLibraryProps {
  library: LectureEntry[];
  onSelect: (entry: LectureEntry) => void;
  onDelete: (id: string) => void;
}

export function LectureLibrary({ library, onSelect, onDelete }: LectureLibraryProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <h2 className="font-semibold text-sm flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          Lecture Library
        </h2>
      </div>
      {library.length === 0 ? (
        <div className="p-4 text-center text-gray-500 text-sm">
          No lectures yet. Upload a video to get started.
        </div>
      ) : (
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {library.map((entry) => (
            <li
              key={entry.id}
              className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-750 cursor-pointer flex items-center justify-between"
            >
              <div
                className="flex-1 min-w-0"
                onClick={() => onSelect(entry)}
              >
                <p className="text-sm font-medium truncate">{entry.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {new Date(entry.date).toLocaleDateString()} &middot; {entry.duration}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(entry.id);
                }}
                className="ml-2 p-1 text-gray-400 hover:text-red-600 transition-colors"
                title="Delete entry"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
