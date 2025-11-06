
import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import PageContainer from '../common/PageContainer';
import Card from '../common/Card';
import { AppOutletContext, AssignmentStatus, StudentMetric } from '../../types';

// Mock data for charts
const mockStudyData: StudentMetric[] = [
  { date: 'Mon', studyHours: 2, assignmentsCompleted: 1, focusScore: 70 },
  { date: 'Tue', studyHours: 3, assignmentsCompleted: 0, focusScore: 85 },
  { date: 'Wed', studyHours: 1.5, assignmentsCompleted: 2, focusScore: 60 },
  { date: 'Thu', studyHours: 4, assignmentsCompleted: 1, focusScore: 90 },
  { date: 'Fri', studyHours: 2.5, assignmentsCompleted: 1, focusScore: 75 },
  { date: 'Sat', studyHours: 5, assignmentsCompleted: 0, focusScore: 80 },
  { date: 'Sun', studyHours: 1, assignmentsCompleted: 0, focusScore: 65 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const AnalyticsDashboard: React.FC = () => {
  const { assignments, plant } = useOutletContext<AppOutletContext>();

  const assignmentStatusData = [
    { name: 'Done', value: assignments.filter(a => a.status === AssignmentStatus.Done).length },
    { name: 'Ongoing', value: assignments.filter(a => a.status === AssignmentStatus.Ongoing).length },
    { name: 'Missed', value: assignments.filter(a => a.status === AssignmentStatus.Missed).length },
  ];
  
  const averageFocusScore = mockStudyData.reduce((acc, curr) => acc + curr.focusScore, 0) / mockStudyData.length;


  return (
    <PageContainer title="Your Performance Analytics">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Weekly Study Hours & Focus</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockStudyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis yAxisId="left" orientation="left" stroke="#8884d8" label={{ value: 'Hours', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" label={{ value: 'Focus %', angle: -90, position: 'insideRight' }} />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="studyHours" fill="#8884d8" name="Study Hours" />
              <Bar yAxisId="right" dataKey="focusScore" fill="#82ca9d" name="Focus Score (%)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Assignment Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={assignmentStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {assignmentStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card>
            <h3 className="text-xl font-semibold text-gray-700 mb-3">Key Metrics</h3>
            <ul className="space-y-3 text-gray-600">
                <li className="flex justify-between"><span>Total Assignments:</span> <span className="font-semibold">{assignments.length}</span></li>
                <li className="flex justify-between"><span>Completed Timely:</span> <span className="font-semibold text-emerald-600">{plant.timelyAssignments}</span></li>
                <li className="flex justify-between"><span>Average Focus:</span> <span className="font-semibold text-sky-600">{averageFocusScore.toFixed(1)}%</span></li>
                <li className="flex justify-between"><span>Current Plant Level:</span> <span className="font-semibold text-amber-600">{plant.level} ({plant.stage})</span></li>
            </ul>
        </Card>
      </div>
    </PageContainer>
  );
};

export default AnalyticsDashboard;
