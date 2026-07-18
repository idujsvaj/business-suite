import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function BusinessSuiteApp() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [activeTab, setActiveTab] = useState('youtube');
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  // Mock Data
  const youtubeStats = {
    subscribers: 45280,
    views: 1250000,
    engagementRate: 8.5,
    revenueMonth: 3450
  };

  const pinterestStats = {
    followers: 12540,
    monthlyOutboundClicks: 85420,
    impressions: 520000,
    saveRate: 4.2
  };

  const analyticsData = [
    { date: '01 Dec', youtube: 4200, pinterest: 3200 },
    { date: '02 Dec', youtube: 5100, pinterest: 4200 },
    { date: '03 Dec', youtube: 3800, pinterest: 3800 },
    { date: '04 Dec', youtube: 4600, pinterest: 4100 },
    { date: '05 Dec', youtube: 5200, pinterest: 4900 },
    { date: '06 Dec', youtube: 4800, pinterest: 5200 },
    { date: '07 Dec', youtube: 6100, pinterest: 5800 }
  ];

  const topPins = [
    { id: 1, title: 'Summer Fashion Guide', saves: 2340, clicks: 5600, impressions: 12000 },
    { id: 2, title: 'DIY Home Decor Ideas', saves: 1890, clicks: 4200, impressions: 9800 },
    { id: 3, title: 'Healthy Recipes 2024', saves: 1650, clicks: 3800, impressions: 8500 }
  ];

  const topVideos = [
    { id: 1, title: 'How to Start Your Business', views: 45200, engagement: 2340, duration: '12:45' },
    { id: 2, title: 'Social Media Marketing Tips', views: 38900, engagement: 1890, duration: '15:30' },
    { id: 3, title: 'Video Editing Tutorial', views: 32100, engagement: 1650, duration: '22:15' }
  ];

  const scheduledContent = [
    { id: 1, platform: 'YouTube', title: 'Product Review - Tech 2024', date: '2024-12-15', time: '10:00 AM', status: 'scheduled' },
    { id: 2, platform: 'Pinterest', title: 'Winter Fashion Collection', date: '2024-12-16', time: '02:00 PM', status: 'scheduled' },
    { id: 3, platform: 'YouTube', title: 'Vlog: Day in My Life', date: '2024-12-17', time: '06:00 PM', status: 'draft' }
  ];

  // Dashboard Component
  const Dashboard = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-8 rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Content Studio Dashboard</h1>
        <p className="text-red-100">Manage YouTube & Pinterest content in one place</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* YouTube Stats */}
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-red-600">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">YouTube Channel</h3>
            <svg className="w-8 h-8 text-red-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 text-sm mb-1">Subscribers</p>
              <p className="text-3xl font-bold text-gray-900">{youtubeStats.subscribers.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Monthly Views</p>
              <p className="text-3xl font-bold text-gray-900">{(youtubeStats.views / 1000).toFixed(0)}K</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Engagement Rate</p>
              <p className="text-3xl font-bold text-gray-900">{youtubeStats.engagementRate}%</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Monthly Revenue</p>
              <p className="text-3xl font-bold text-green-600">${youtubeStats.revenueMonth.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Pinterest Stats */}
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-red-500">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Pinterest Account</h3>
            <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
              <path d="M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0z" fill="currentColor"/>
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 text-sm mb-1">Followers</p>
              <p className="text-3xl font-bold text-gray-900">{pinterestStats.followers.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Monthly Clicks</p>
              <p className="text-3xl font-bold text-gray-900">{(pinterestStats.monthlyOutboundClicks / 1000).toFixed(0)}K</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Impressions</p>
              <p className="text-3xl font-bold text-gray-900">{(pinterestStats.impressions / 1000).toFixed(0)}K</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Save Rate</p>
              <p className="text-3xl font-bold text-red-500">{pinterestStats.saveRate}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Chart */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Weekly Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={analyticsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="youtube" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444' }} />
            <Line type="monotone" dataKey="pinterest" stroke="#ec4899" strokeWidth={2} dot={{ fill: '#ec4899' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Videos */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Top YouTube Videos</h3>
          <div className="space-y-4">
            {topVideos.map((video) => (
              <div key={video.id} className="border-b pb-4 last:border-0">
                <h4 className="font-semibold text-gray-900 mb-2">{video.title}</h4>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <p className="text-gray-600">Views</p>
                    <p className="font-bold text-gray-900">{(video.views / 1000).toFixed(0)}K</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Engagement</p>
                    <p className="font-bold text-gray-900">{video.engagement}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Duration</p>
                    <p className="font-bold text-gray-900">{video.duration}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Pins */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Top Pinterest Pins</h3>
          <div className="space-y-4">
            {topPins.map((pin) => (
              <div key={pin.id} className="border-b pb-4 last:border-0">
                <h4 className="font-semibold text-gray-900 mb-2">{pin.title}</h4>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <p className="text-gray-600">Saves</p>
                    <p className="font-bold text-gray-900">{pin.saves}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Clicks</p>
                    <p className="font-bold text-gray-900">{pin.clicks}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Impressions</p>
                    <p className="font-bold text-gray-900">{(pin.impressions / 1000).toFixed(0)}K</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Content Calendar Component
  const ContentCalendar = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">Content Calendar</h2>
        <button
          onClick={() => setShowScheduleModal(true)}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition"
        >
          + Schedule Content
        </button>
      </div>

      {/* Platform Tabs */}
      <div className="flex gap-4 border-b">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 font-medium ${activeTab === 'all' ? 'border-b-2 border-red-600 text-red-600' : 'text-gray-600'}`}
        >
          All Content
        </button>
        <button
          onClick={() => setActiveTab('youtube')}
          className={`px-4 py-2 font-medium ${activeTab === 'youtube' ? 'border-b-2 border-red-600 text-red-600' : 'text-gray-600'}`}
        >
          YouTube
        </button>
        <button
          onClick={() => setActiveTab('pinterest')}
          className={`px-4 py-2 font-medium ${activeTab === 'pinterest' ? 'border-b-2 border-red-600 text-red-600' : 'text-gray-600'}`}
        >
          Pinterest
        </button>
      </div>

      {/* Calendar View */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="space-y-3">
          {scheduledContent.map((item) => {
            if (activeTab !== 'all' && activeTab !== item.platform.toLowerCase()) return null;
            return (
              <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 transition">
                <div className="flex-shrink-0">
                  {item.platform === 'YouTube' ? (
                    <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
                      <path d="M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0z" fill="currentColor"/>
                    </svg>
                  )}
                </div>
                <div className="flex-grow">
                  <h4 className="font-semibold text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.platform} • {item.date} at {item.time}</p>
                </div>
                <div className="flex-shrink-0">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${item.status === 'scheduled' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {item.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  // Analytics Component
  const Analytics = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900">Analytics & Insights</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Metrics */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Platform Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={[
              { name: 'Views/Clicks', youtube: 12500, pinterest: 8542 },
              { name: 'Engagement', youtube: 850, pinterest: 520 },
              { name: 'Growth', youtube: 450, pinterest: 420 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="youtube" fill="#ef4444" />
              <Bar dataKey="pinterest" fill="#ec4899" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Engagement Distribution */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Traffic Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={[
                { name: 'YouTube', value: 65 },
                { name: 'Pinterest', value: 35 }
              ]} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name} ${value}%`} outerRadius={80}>
                <Cell fill="#ef4444" />
                <Cell fill="#ec4899" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm mb-1">Total Reach</p>
          <p className="text-2xl font-bold text-gray-900">1.77M</p>
          <p className="text-green-600 text-sm mt-2">↑ 12% vs last month</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm mb-1">Total Engagement</p>
          <p className="text-2xl font-bold text-gray-900">2,340</p>
          <p className="text-green-600 text-sm mt-2">↑ 8% vs last month</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm mb-1">Total Followers</p>
          <p className="text-2xl font-bold text-gray-900">57.8K</p>
          <p className="text-green-600 text-sm mt-2">↑ 5% vs last month</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm mb-1">Revenue</p>
          <p className="text-2xl font-bold text-gray-900">$3,450</p>
          <p className="text-green-600 text-sm mt-2">↑ 15% vs last month</p>
        </div>
      </div>
    </div>
  );

  // Settings Component
  const Settings = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900">Settings</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Account Settings */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Connected Accounts</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <svg className="w-8 h-8 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-900">YouTube Channel</p>
                    <p className="text-sm text-gray-600">@YourChannel • Connected</p>
                  </div>
                </div>
                <button className="text-blue-600 hover:text-blue-700 font-medium">Manage</button>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
                    <path d="M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0z" fill="currentColor"/>
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-900">Pinterest Account</p>
                    <p className="text-sm text-gray-600">@YourPinterest • Connected</p>
                  </div>
                </div>
                <button className="text-blue-600 hover:text-blue-700 font-medium">Manage</button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Notifications</h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4" />
                <span className="text-gray-700">Email notifications for new comments</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4" />
                <span className="text-gray-700">Daily performance summary</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4" />
                <span className="text-gray-700">Weekly analytics report</span>
              </label>
            </div>
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-red-400 to-red-600 rounded-full mx-auto mb-4"></div>
          <h3 className="text-lg font-bold text-gray-900">John Creator</h3>
          <p className="text-gray-600 text-sm mb-4">Premium Member</p>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition mb-2">
            Edit Profile
          </button>
          <button className="w-full border border-red-600 text-red-600 hover:bg-red-50 py-2 rounded-lg font-medium transition">
            Logout
          </button>
        </div>
      </div>
    </div>
  );

  // Schedule Modal
  const ScheduleModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Schedule Content</h2>
          <button
            onClick={() => setShowScheduleModal(false)}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Platform</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none">
              <option>YouTube</option>
              <option>Pinterest</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
            <input
              type="text"
              placeholder="Content title"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              rows="4"
              placeholder="Content description"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
              <input
                type="time"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setShowScheduleModal(false)}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                setShowScheduleModal(false);
                alert('Content scheduled successfully!');
              }}
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition"
            >
              Schedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">✦</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Content Studio</h1>
          </div>
          <div className="text-sm text-gray-600">Welcome, Creator!</div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-lg min-h-screen">
          <nav className="p-4 space-y-2">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${
                currentPage === 'dashboard'
                  ? 'bg-red-100 text-red-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              📊 Dashboard
            </button>
            <button
              onClick={() => setCurrentPage('calendar')}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${
                currentPage === 'calendar'
                  ? 'bg-red-100 text-red-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              📅 Content Calendar
            </button>
            <button
              onClick={() => setCurrentPage('analytics')}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${
                currentPage === 'analytics'
                  ? 'bg-red-100 text-red-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              📈 Analytics
            </button>
            <button
              onClick={() => setCurrentPage('settings')}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${
                currentPage === 'settings'
                  ? 'bg-red-100 text-red-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              ⚙️ Settings
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {currentPage === 'dashboard' && <Dashboard />}
          {currentPage === 'calendar' && <ContentCalendar />}
          {currentPage === 'analytics' && <Analytics />}
          {currentPage === 'settings' && <Settings />}
        </main>
      </div>

      {/* Schedule Modal */}
      {showScheduleModal && <ScheduleModal />}
    </div>
  );
}