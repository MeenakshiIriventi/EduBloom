import React from 'react';
import { useOutletContext } from 'react-router-dom';
import PageContainer from '../common/PageContainer';
import Card from '../common/Card';
import Button from '../common/Button'; // Added import for Button
import { AppOutletContext } from '../../types';
import { PLANT_GROWTH_STAGES_DETAILS } from '../../constants';
import { UserCircleIcon, EnvelopeIcon, AcademicCapIcon, StarIcon } from '@heroicons/react/24/solid';

const UserProfile: React.FC = () => {
  const { currentUser, plant } = useOutletContext<AppOutletContext>();

  if (!currentUser) {
    return <PageContainer title="Profile"><p>Loading user data...</p></PageContainer>;
  }
  
  const plantDetails = PLANT_GROWTH_STAGES_DETAILS[plant.stage];

  return (
    <PageContainer title="Your Profile">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 text-center">
            <UserCircleIcon className="h-24 w-24 text-emerald-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">{currentUser.username}</h2>
            <p className="text-gray-500">{currentUser.email}</p>
            <p className="mt-1 px-3 py-1 inline-block bg-sky-100 text-sky-700 text-sm font-semibold rounded-full capitalize">{currentUser.role}</p>
        </Card>

        <Card className="md:col-span-2">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Account Information</h3>
            <div className="space-y-3">
                <div className="flex items-center">
                    <EnvelopeIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <span className="text-gray-600">Email: {currentUser.email}</span>
                </div>
                 <div className="flex items-center">
                    <AcademicCapIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <span className="text-gray-600">Role: {currentUser.role}</span>
                </div>
                {/* Add more profile fields as needed */}
            </div>
            <Button color="secondary" variant="outline" size="sm" className="mt-6" onClick={() => alert('Edit profile functionality to be implemented.')}>Edit Profile</Button>
        </Card>

        <Card className="md:col-span-3">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Your EduBloom Plant Progress</h3>
            <div className="flex items-center space-x-4">
                <span className="text-6xl">{plantDetails.icon}</span>
                <div>
                    <p className="text-2xl font-semibold text-emerald-600">{plant.stage}</p>
                    <p className="text-gray-600">Level: {plant.level}</p>
                    <p className="text-sm text-gray-500">{plantDetails.description}</p>
                </div>
            </div>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <div><StarIcon className="h-4 w-4 inline text-yellow-400 mr-1"/>Water: <span className="font-medium">{plant.waterLevel}%</span></div>
                <div><StarIcon className="h-4 w-4 inline text-yellow-400 mr-1"/>Fertilizer: <span className="font-medium">{plant.fertilizerLevel}%</span></div>
                <div><StarIcon className="h-4 w-4 inline text-yellow-400 mr-1"/>Sunlight: <span className="font-medium">{plant.sunlightHours} hrs</span></div>
                <div><StarIcon className="h-4 w-4 inline text-yellow-400 mr-1"/>Focus Streak: <span className="font-medium">{plant.focusStreak} days</span></div>
                <div><StarIcon className="h-4 w-4 inline text-yellow-400 mr-1"/>Timely Tasks: <span className="font-medium">{plant.timelyAssignments}</span></div>
                <div><StarIcon className="h-4 w-4 inline text-yellow-400 mr-1"/>Consistency: <span className="font-medium">{plant.consistencyScore}/100</span></div>
            </div>
        </Card>
      </div>
    </PageContainer>
  );
};

export default UserProfile;