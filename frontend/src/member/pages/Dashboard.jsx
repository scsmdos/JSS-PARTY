import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiUser, FiMapPin, FiUsers, FiShare2, FiCreditCard, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';

const SECTIONS = [
  { key: 'personal', label: 'Personal Info', icon: FiUser, to: '/member/profile' },
  { key: 'location', label: 'Location Details', icon: FiMapPin, to: '/member/location' },
  { key: 'family', label: 'Family Members', icon: FiUsers, to: '/member/family' },
  { key: 'social', label: 'Social Media', icon: FiShare2, to: '/member/social' },
  { key: 'card', label: 'Membership Card', icon: FiCreditCard, to: '/member/card' },
];

export default function MemberDashboard() {
  const { member } = useAuth();

  // Calculate profile completion (5 steps = 20% each)
  const isBasicInfoDone = !!(member?.full_name && member?.dob && member?.gender && member?.occupation && member?.email && member?.voter_id);
  const isAddressDone = !!(member?.state && member?.district && member?.block && member?.village_ward);
  const isPhotoDone = !!member?.photo_url;
  const isFamilyDone = !!(member?.family_members_count > 0);
  const isSocialDone = !!(member?.social_profiles_count > 0);

  const completion = [
    isBasicInfoDone,
    isAddressDone,
    isPhotoDone,
    isFamilyDone,
    isSocialDone,
  ];
  const completedCount = completion.filter(Boolean).length;
  const percentage = Math.round((completedCount / completion.length) * 100);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Profile Completion */}
      <div className="bg-white border border-gray-100 p-6 shadow-sm rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-sm font-bold text-gray-700">Profile Completion</h2>
          <span className="font-heading font-black text-maroon text-lg">{percentage}%</span>
        </div>
        <div className="h-2.5 bg-gray-100 w-full rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-maroon to-maroon-light transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(122,0,0,0.2)]"
            style={{ width: `${percentage}%` }}
          />
        </div>
        {percentage < 80 && (
          <p className="text-xs text-gray-400 font-medium font-body mt-3 bg-gray-50 p-2 rounded-lg inline-block border border-gray-100">
            Complete at least 80% of your profile to generate your Membership Card
          </p>
        )}
      </div>

      {/* Quick Links Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SECTIONS.map(({ key, label, icon: Icon, to }) => {
          const done = key === 'personal' ? isBasicInfoDone
            : key === 'location' ? isAddressDone
              : key === 'family' ? isFamilyDone
                : key === 'social' ? isSocialDone
                  : key === 'card' ? percentage >= 80
                    : false;
          return (
            <Link
              key={key}
              to={key === 'card' && percentage < 80 ? '#' : to}
              onClick={(e) => {
                if (key === 'card' && percentage < 80) {
                  e.preventDefault();
                  alert('Please complete at least 80% of your profile to access your Membership Card.');
                }
              }}
              className={`bg-white border p-5 shadow-sm rounded-2xl hover:shadow-xl transition-all duration-300 group flex items-start gap-4 ring-1 ring-black/5 ${key === 'card' && percentage < 80
                  ? 'border-gray-200 opacity-75 cursor-not-allowed'
                  : 'border-gray-100 hover:border-maroon-200 hover:-translate-y-1'
                }`}
            >
              <div className="w-12 h-12 bg-maroon-50 rounded-xl flex items-center justify-center group-hover:bg-maroon-light transition-colors shrink-0">
                <Icon className="text-maroon" size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-heading font-bold text-sm text-gray-800 tracking-tight">{label}</p>
                <p className={`text-[11px] font-bold font-body mt-1 uppercase tracking-wider ${done ? 'text-maroon-600' : 'text-amber-500'}`}>
                  {done ? 'Completed' : 'Incomplete'}
                </p>
              </div>
              {done
                ? <FiCheckCircle className="text-maroon-light shrink-0 mt-0.5" size={18} />
                : <FiAlertCircle className="text-amber-400 shrink-0 mt-0.5" size={18} />
              }
            </Link>
          );
        })}
      </div>

      {/* Status Badge */}
      <div className="bg-white border border-gray-100 p-5 shadow-sm rounded-2xl flex items-center gap-4 border-l-4 border-l-maroon">
        <div className="w-3 h-3 rounded-full animate-pulse bg-maroon-light shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
        <p className="text-sm font-medium font-body text-gray-700">
          Membership Status:{' '}
          <span className="font-bold ml-1 px-2 py-0.5 rounded text-xs uppercase bg-maroon-50 text-maroon">
            Active
          </span>
        </p>
      </div>
    </div>
  );
}

