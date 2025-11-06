
import React, { useState, useMemo } from 'react';
import './AssignmentList.css';
import { useOutletContext } from 'react-router-dom';
import { Assignment, AssignmentStatus, AppOutletContext } from '../../types'; // Ensured this path is relative
import AssignmentItem from './AssignmentItem';
import PageContainer from '../common/PageContainer';
import Button from '../common/Button'; 

const AssignmentList: React.FC = () => {
  const { assignments, updateAssignmentStatus } = useOutletContext<AppOutletContext>();
  const [activeTab, setActiveTab] = useState<AssignmentStatus>(AssignmentStatus.Ongoing);

  const filteredAssignments = useMemo(() => {
    return assignments.filter(a => a.status === activeTab);
  }, [assignments, activeTab]);

  const tabs: AssignmentStatus[] = [AssignmentStatus.Ongoing, AssignmentStatus.Done, AssignmentStatus.Missed];

  return (
    <PageContainer title="Your Assignments">
      <div className="mb-6">
        <div className="flex space-x-2 border-b border-gray-300">
          {tabs.map(tab => (
            <Button
              key={tab}
              onClick={() => setActiveTab(tab)}
              variant={activeTab === tab ? 'solid' : 'outline'}
              color={activeTab === tab ? 'primary' : 'default'}
              className={`py-2 px-4 rounded-t-md ${activeTab !== tab ? 'text-gray-600' : ''}`}
            >
              {tab} ({assignments.filter(a => a.status === tab).length})
            </Button>
          ))}
        </div>
      </div>

      {filteredAssignments.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No assignments in this category.</p>
      ) : (
        <div className="space-y-4">
          {filteredAssignments.map(assignment => (
            <AssignmentItem 
              key={assignment.id} 
              assignment={assignment} 
              onUpdateStatus={updateAssignmentStatus} 
            />
          ))}
        </div>
      )}
    </PageContainer>
  );
};

export default AssignmentList;
