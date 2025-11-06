
import React from 'react';
import { useOutletContext } from 'react-router-dom';
import PageContainer from '../common/PageContainer';
import Card from '../common/Card';
import { AppOutletContext } from '../../types'; // Ensure this type is appropriate or adjust if needed

const TeacherDashboard: React.FC = () => {
  const { currentUser } = useOutletContext<AppOutletContext>(); // Teachers might use currentUser from context

  return (
    <PageContainer title={`Welcome, ${currentUser?.username || 'Teacher'} (Teacher View)`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-xl font-semibold text-gray-700 mb-3">Quick Actions</h3>
          <ul className="space-y-2">
            <li><button className="text-emerald-600 hover:underline">View Student Progress</button></li>
            <li><button className="text-emerald-600 hover:underline">Manage Assignments</button></li>
            <li><button className="text-emerald-600 hover:underline">Create Announcements</button></li>
            <li><button className="text-emerald-600 hover:underline">Schedule Classes</button></li>
          </ul>
        </Card>
        <Card>
          <h3 className="text-xl font-semibold text-gray-700 mb-3">Overview</h3>
          <p className="text-gray-600">
            This is your teacher dashboard. From here, you can manage your classes,
            assignments, students, and view analytics.
          </p>
          <p className="text-gray-600 mt-2">
            More features will be added here soon to help you in your teaching journey on EduBloom!
          </p>
        </Card>
         <Card className="md:col-span-2">
            <h3 className="text-xl font-semibold text-gray-700 mb-3">Upcoming Classes</h3>
            <p className="text-gray-500">No upcoming classes scheduled yet. (Placeholder)</p>
        </Card>
      </div>
    </PageContainer>
  );
};

export default TeacherDashboard;
