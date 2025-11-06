
import React from 'react';
import './MainDashboard.css';
import { useOutletContext } from 'react-router-dom';
import PlantDisplay from './PlantDisplay';
import QuoteDisplay from './QuoteDisplay';
import PageContainer from '../common/PageContainer';
import { AppOutletContext } from '../../types';

const MainDashboard: React.FC = () => {
  const { plant, dailyQuote, currentUser } = useOutletContext<AppOutletContext>();

  return (
    <PageContainer title={`Welcome, ${currentUser?.username || 'Student'}!`}>
      <div className="main-dashboard-container">
        <div className="main-dashboard-content">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
            <PlantDisplay plant={plant} />
          </div>
          <div className="space-y-6">
            {dailyQuote && <QuoteDisplay quote={dailyQuote} />}
            <div className="p-6 bg-white rounded-xl shadow-lg">
              <h3 className="main-dashboard-header">Quick Stats</h3>
              <ul className="space-y-2 text-gray-600">
                <li><span className="font-medium text-emerald-600">Plant Level:</span> {plant.level}</li>
                <li><span className="font-medium text-sky-600">Focus Streak:</span> {plant.focusStreak} days</li>
                <li><span className="font-medium text-amber-600">Timely Assignments:</span> {plant.timelyAssignments}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};

export default MainDashboard;
