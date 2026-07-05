export interface TranscriptSegment {
  id: string;
  timestamp: number;
  text: string;
  highlighted: boolean;
}

export interface LectureEntry {
  id: string;
  name: string;
  date: string;
  duration: string;
}

// Simulated transcription result - in production this calls Whisper API
const sampleTranscripts: Record<string, TranscriptSegment[]> = {
  default: [
    { id: "1", timestamp: 0, text: "Good morning everyone. Today we're going to talk about the mitochondrial membrane potential.", highlighted: false },
    { id: "2", timestamp: 15, text: "This is a key concept in cellular biology that determines how cells produce energy.", highlighted: false },
    { id: "3", timestamp: 30, text: "The mitochondria are often called the powerhouse of the cell.", highlighted: false },
    { id: "4", timestamp: 45, text: "Let's look at how the electron transport chain works.", highlighted: false },
    { id: "5", timestamp: 60, text: "The proton gradient is established across the inner membrane.", highlighted: false },
    { id: "6", timestamp: 75, text: "ATP synthase then uses this gradient to produce ATP.", highlighted: false },
    { id: "7", timestamp: 90, text: "This will be on the test, so make sure you understand these steps.", highlighted: false },
    { id: "8", timestamp: 105, text: "Any questions before we move on to the next topic?", highlighted: false },
  ],
  "Sample Lecture.mp4": [
    { id: "1", timestamp: 0, text: "Welcome to Introduction to Machine Learning.", highlighted: false },
    { id: "2", timestamp: 12, text: "Today we'll cover supervised vs unsupervised learning.", highlighted: false },
    { id: "3", timestamp: 25, text: "In supervised learning, we have labeled training data.", highlighted: false },
    { id: "4", timestamp: 40, text: "The model learns to map inputs to outputs.", highlighted: false },
    { id: "5", timestamp: 55, text: "Unsupervised learning finds patterns without labels.", highlighted: false },
    { id: "6", timestamp: 70, text: "Clustering is a common unsupervised technique.", highlighted: false },
    { id: "7", timestamp: 85, text: "Let's look at k-means clustering algorithm.", highlighted: false },
  ],
};

export function processTranscription(fileName: string): TranscriptSegment[] {
  // Simulate Whisper transcription
  const segments = sampleTranscripts[fileName] || sampleTranscripts["default"];
  return segments.map((s) => ({ ...s }));
}
// hmm
// fix later
