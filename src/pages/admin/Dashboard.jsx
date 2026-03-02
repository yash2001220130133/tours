import React, { useEffect, useState } from 'react';
import { getEnquiries, getTourTypes, getSocialPosts } from '../../api/services';
import { Users, FileText, Instagram } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState({
        enquiries: 0,
        tourTypes: 0,
        posts: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Fetch counts - In a real app, maybe a dedicated stats endpoint
                // For now, fetch lists and count.
                const bookingsRes = await getEnquiries();
                const toursRes = await getTourTypes();
                const socialRes = await getSocialPosts();

                setStats({
                    enquiries: bookingsRes.data.data.length,
                    tourTypes: toursRes.data.data.length,
                    posts: socialRes.data.data.length
                });
            } catch (err) {
                console.error("Failed to load stats", err);
            }
        };
        fetchStats();
    }, []);

    const StatCard = ({ icon: Icon, title, value, color }) => (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`p-4 rounded-full ${color} text-white`}>
                <Icon size={24} />
            </div>
            <div>
                <p className="text-gray-500 text-sm">{title}</p>
                <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
            </div>
        </div>
    );

    return (
        <div>
            <h1 className="text-2xl font-bold mb-8 text-gray-800">Dashboard Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard icon={Users} title="Total Enquiries" value={stats.enquiries} color="bg-blue-500" />
                <StatCard icon={FileText} title="Tour Types" value={stats.tourTypes} color="bg-emerald-500" />
                <StatCard icon={Instagram} title="Social Posts" value={stats.posts} color="bg-pink-500" />
            </div>
        </div>
    );
};

export default Dashboard;
