
import React from 'react';
import { ClassRecording } from '../../types';
import PageContainer from '../common/PageContainer';
import Card from '../common/Card';
import Button from '../common/Button';
import { PlayCircleIcon } from '@heroicons/react/24/solid';

const mockRecordings: ClassRecording[] = [
  { id: 'rec1', title: 'Algebra Basics - Lecture 1', subject: 'Mathematics', date: '2024-07-15', url: '#', duration: '45:12' },
  { id: 'rec2', title: 'Introduction to Photosynthesis', subject: 'Biology', date: '2024-07-14', url: '#', duration: '50:03' },
  { id: 'rec3', title: 'World War II - Overview', subject: 'History', date: '2024-07-12', url: '#', duration: '55:30' },
];

const ClassRecordingsList: React.FC = () => {
  return (
    <PageContainer title="Class Recordings">
      {mockRecordings.length === 0 ? (
        <p className="text-gray-500">No recordings available yet.</p>
      ) : (
        <div className="space-y-4">
          {mockRecordings.map(recording => (
            <Card key={recording.id} className="hover:shadow-xl transition-shadow">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                <div>
                  <h3 className="text-xl font-semibold text-emerald-700">{recording.title}</h3>
                  <p className="text-sm text-gray-500">
                    Subject: {recording.subject} | Date: {new Date(recording.date).toLocaleDateString()} | Duration: {recording.duration}
                  </p>
                </div>
                <Button 
                    onClick={() => alert(`Playing ${recording.title}`)} 
                    color="primary" 
                    className="mt-3 sm:mt-0"
                    variant="icon"
                >
                  <PlayCircleIcon className="h-6 w-6 mr-2" />
                  Watch Recording
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </PageContainer>
  );
};

export default ClassRecordingsList;
