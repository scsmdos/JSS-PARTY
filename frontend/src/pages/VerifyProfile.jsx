import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiCheckCircle, FiXCircle, FiMapPin, FiCalendar, FiUser, FiAlertCircle } from 'react-icons/fi';
import axios from 'axios';
import logo from '../assets/logo.png';

export default function VerifyProfile() {
  const { member_id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/verify/${member_id}`);
        setProfile(res.data.data);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [member_id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-12 h-12 border-4 border-maroon-light border-t-maroon rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center space-y-4">
          <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiXCircle size={40} />
          </div>
          <h2 className="text-2xl font-black text-gray-800">Invalid Member ID</h2>
          <p className="text-gray-500">The QR code scanned does not match any active member in our database.</p>
          <Link to="/" className="inline-block mt-4 bg-maroon text-white px-6 py-3 rounded-xl font-bold hover:bg-maroon-dark transition-colors">
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  const isActive = profile.status === 'active';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 py-12">
      <div className="bg-white rounded-[2rem] shadow-2xl max-w-md w-full overflow-hidden border border-gray-100">
        {/* Header Banner */}
        <div className="bg-gradient-to-br from-maroon-dark via-maroon to-maroon-light p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gold-400/20 rounded-full blur-xl -ml-8 -mb-8"></div>
          
          <img src={logo} alt="JSS" className="w-16 h-16 mx-auto mb-4 drop-shadow-md relative z-10 bg-white p-2 rounded-full" />
          <h1 className="text-xl font-black text-white tracking-wider mb-1 relative z-10">JHARKHAND SEVA SHAKTI</h1>
          <p className="text-gold-400 text-xs font-bold tracking-[0.2em] relative z-10">DIGITAL IDENTITY VERIFICATION</p>
        </div>

        {/* Profile Content */}
        <div className="p-8 -mt-6 relative z-20">
          <div className="flex flex-col items-center">
            {/* Photo Avatar */}
            <div className="relative">
              <div className="w-28 h-28 bg-white p-1.5 rounded-2xl shadow-lg rotate-3 transition-transform hover:rotate-0 border border-gray-100">
                <div className="w-full h-full bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
                  {profile.photo_url ? (
                    <img src={profile.photo_url} alt={profile.full_name} className="w-full h-full object-cover" />
                  ) : (
                    <FiUser size={40} className="text-gray-300" />
                  )}
                </div>
              </div>
              
              {/* Status Badge */}
              <div className={`absolute -bottom-3 -right-3 px-3 py-1 rounded-full text-xs font-black shadow-md border-2 border-white flex items-center gap-1.5 ${isActive ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                {isActive ? <FiCheckCircle size={12} /> : <FiAlertCircle size={12} />}
                {profile.status.toUpperCase()}
              </div>
            </div>

            <h2 className="text-2xl font-black text-gray-800 mt-6 mb-1 text-center">{profile.full_name}</h2>
            <div className="inline-flex items-center justify-center px-3 py-1 bg-gray-100 rounded-md text-xs font-bold text-gray-500 font-mono">
              {profile.member_id}
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-maroon shrink-0">
                <FiMapPin size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">Location</p>
                <p className="text-sm font-bold text-gray-700">
                  {profile.district !== 'Not Provided' && profile.state !== 'Not Provided'
                    ? `${profile.district}, ${profile.state}`
                    : profile.district !== 'Not Provided' ? profile.district 
                    : profile.state !== 'Not Provided' ? profile.state 
                    : 'Not Provided'}
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-maroon shrink-0">
                <FiCalendar size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">Member Since</p>
                <p className="text-sm font-bold text-gray-700">{profile.joined_at}</p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-400 font-medium">This is an officially verified digital record.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
