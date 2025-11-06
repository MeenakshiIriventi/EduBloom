
import React, { useState, useEffect } from 'react';
import { gradeAssignmentWithGemini } from '../../services/geminiService';
import LoadingSpinner from '../common/LoadingSpinner';
import Button from '../common/Button';

interface AutoGraderProps {
  assignmentTitle: string;
  submissionContent: string;
  onGradingComplete: (grade: number, feedback: string) => void;
  setIsProcessing: (isProcessing: boolean) => void;
}

const AutoGrader: React.FC<AutoGraderProps> = ({ assignmentTitle, submissionContent, onGradingComplete, setIsProcessing }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const performGrading = async () => {
      if (!submissionContent) return;

      setIsLoading(true);
      setIsProcessing(true);
      setError(null);

      try {
        // Here, we would provide more context if needed, e.g., grading rubric
        const prompt = `
          You are an AI grading assistant. Grade the following student submission for the assignment titled "${assignmentTitle}".
          The submission is:
          ---
          ${submissionContent}
          ---
          Provide a numerical grade out of 100 and brief feedback.
          Return the response as a JSON object with keys "grade" (number) and "feedback" (string).
          For example: {"grade": 85, "feedback": "Good effort, but consider elaborating on point X."}
        `;
        
        const result = await gradeAssignmentWithGemini(prompt);
        onGradingComplete(result.grade, result.feedback);
      } catch (err) {
        console.error("Auto-grading error:", err);
        setError((err as Error).message || "Failed to auto-grade the assignment. Please try again or submit manually.");
        // If there's an error, we don't call onGradingComplete with a success
      } finally {
        setIsLoading(false);
        setIsProcessing(false);
      }
    };

    performGrading();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assignmentTitle, submissionContent]); // Rerun if these change, though typically this component mounts to do one job

  if (isLoading) {
    return (
      <div className="mt-4 p-4 border border-blue-200 rounded-md bg-blue-50 text-center">
        <LoadingSpinner text="Auto-grading in progress..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-4 p-4 border border-red-300 rounded-md bg-red-100 text-red-700">
        <p className="font-semibold">Grading Error:</p>
        <p>{error}</p>
        <Button onClick={() => onGradingComplete(0, "Manual review needed due to grading error.")} color="warning" className="mt-2">
          Proceed with Manual Review
        </Button>
      </div>
    );
  }

  return null; // The parent component handles display of results once onGradingComplete is called
};

export default AutoGrader;
