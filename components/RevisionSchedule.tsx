
import React from 'react';
import { RevisionScheduleItem } from '../types';

interface RevisionScheduleProps {
  schedule: RevisionScheduleItem[];
}

const RevisionSchedule: React.FC<RevisionScheduleProps> = ({ schedule }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-2xl mt-8">
      <div className="flex items-center mb-6">
        <div className="p-2 bg-indigo-100 rounded-lg mr-4 text-indigo-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-800">Your Personalized Revision Plan</h3>
      </div>
      
      <div className="space-y-4">
        {schedule.map((item, index) => (
          <div key={index} className="flex gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
            <div className="flex-shrink-0">
              <span className="inline-block px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full uppercase">
                {item.day}
              </span>
            </div>
            <div className="flex-grow">
              <h4 className="font-bold text-gray-800 text-sm mb-1">{item.topic}</h4>
              <p className="text-gray-600 text-sm mb-2">{item.activity}</p>
              <div className="flex items-center text-xs text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {item.timeEstimate}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RevisionSchedule;
