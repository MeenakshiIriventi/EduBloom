import React, { useState, useCallback } from 'react';
import { Assignment, AssignmentStatus } from '../../types';
import Button from '../common/Button';
import Card from '../common/Card';
import AutoGrader from './AutoGrader'; // Import AutoGrader

interface AssignmentItemProps {
  assignment: Assignment;
  onUpdateStatus: (id: string, status: AssignmentStatus, grade?: number, feedback?: string) => void;
}

const AssignmentItem: React.FC<AssignmentItemProps> = ({ assignment, onUpdateStatus }) => {
  const [submissionText, setSubmissionText] = useState(assignment.submission || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showGrader, setShowGrader] = useState(false);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setSubmissionText(e.target.value);
  };

  const handleSubmitForGrading = async () => {
    if (!submissionText.trim()) {
      alert("Please enter your submission.");
      return;
    }
    setShowGrader(true); // Show grader, which will handle the API call
  };

  const handleGradingComplete = useCallback((grade: number, feedback: string) => {
    onUpdateStatus(assignment.id, AssignmentStatus.Done, grade, feedback);
    setShowGrader(false);
    setIsSubmitting(false); // Make sure to set this
  }, [assignment.id, onUpdateStatus]);
  
  const handleMarkAsDone = () => {
    // For assignments not requiring auto-grading or if user wants to bypass
    onUpdateStatus(assignment.id, AssignmentStatus.Done, undefined, "Manually marked as done.");
  };

  const isOverdue = new Date(assignment.dueDate) < new Date() && assignment.status === AssignmentStatus.Ongoing;

  return (
    <Card className={`border-l-4 ${isOverdue ? 'border-red-500' : 'border-emerald-500'}`}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">{assignment.title}</h3>
          <p className="text-sm text-gray-500">Subject: {assignment.subject} | Due: {new Date(assignment.dueDate).toLocaleDateString()}</p>
        </div>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
          assignment.status === AssignmentStatus.Done ? 'bg-green-100 text-green-700' :
          assignment.status === AssignmentStatus.Missed ? 'bg-red-100 text-red-700' :
          'bg-yellow-100 text-yellow-700'
        }`}>
          {assignment.status}
        </span>
      </div>
      <p className="text-gray-600 mt-2 mb-4">{assignment.description}</p>

      {assignment.status === AssignmentStatus.Ongoing && (
        <div className="mt-4">
          <label htmlFor={`submission-${assignment.id}`} className="block text-sm font-medium text-gray-700 mb-1">
            Your Submission:
          </label>
          <textarea
            id={`submission-${assignment.id}`}
            rows={4}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
            value={submissionText}
            onChange={handleTextChange}
            placeholder="Type your assignment answer here..."
          />
          <div className="mt-3 flex space-x-2">
            <Button onClick={handleSubmitForGrading} color="primary" disabled={isSubmitting || !submissionText.trim()}>
              {isSubmitting ? 'Submitting...' : 'Submit for Auto-Grading'}
            </Button>
            <Button onClick={handleMarkAsDone} color="secondary" variant="outline">
              Mark as Done (Manual)
            </Button>
          </div>
        </div>
      )}

      {showGrader && assignment.status === AssignmentStatus.Ongoing && (
        <AutoGrader
          assignmentTitle={assignment.title}
          submissionContent={submissionText}
          onGradingComplete={handleGradingComplete}
          setIsProcessing={setIsSubmitting}
        />
      )}

      {assignment.status === AssignmentStatus.Done && assignment.grade !== undefined && (
        <div className="mt-4 p-3 bg-green-50 rounded-md border border-green-200">
          <h4 className="font-semibold text-green-700">Grading Result:</h4>
          <p className="text-lg">Score: <span className="font-bold">{assignment.grade}/100</span></p>
          <p className="text-sm mt-1">Feedback: {assignment.feedback}</p>
        </div>
      )}
      {assignment.status === AssignmentStatus.Missed && (
         <p className="mt-4 text-red-600 font-medium">This assignment was missed.</p>
      )}
    </Card>
  );
};

export default AssignmentItem;