import React, { useState, useEffect } from 'react';
import { Plus, Users, ArrowRight, Edit, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import gdgBranding from '../assets/gdg_branding.jpg';
import flcLogo from '../assets/flc_logo.jpg';
import vertexLogo from '../assets/vertex_logo.jpg';

const Clubs = () => {
    const [clubs, setClubs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentClubId, setCurrentClubId] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        image: '',
        registrationLink: ''
    });

    const user = JSON.parse(localStorage.getItem('user'));
    const canCreate = user && (user.role === 'teacher' || user.role === 'admin');

    useEffect(() => {
        fetchClubs();
    }, []);

    const fetchClubs = async () => {
        try {
            const res = await api.get('/clubs');
            setClubs(res.data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (club) => {
        setFormData({
            name: club.name,
            description: club.description,
            image: club.image || '',
            registrationLink: club.registrationLink || ''
        });
        setCurrentClubId(club._id);
        setIsEditing(true);
        setShowModal(true);
    };

    const handleCreate = () => {
        setFormData({ name: '', description: '', image: '', registrationLink: '' });
        setIsEditing(false);
        setCurrentClubId(null);
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.put(`/clubs/${currentClubId}`, formData);
            } else {
                await api.post('/clubs', formData);
            }
            setShowModal(false);
            fetchClubs();
        } catch (err) {
            console.error(err);
            const msg = err.response?.data?.message || err.message || 'Unknown Error';
            const status = err.response?.status || 'No Status';
            alert(`Error (${status}): ${msg}`);
        }
    };

    if (loading) return <div className="text-center py-10">Loading...</div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Student Clubs</h1>
                    <p className="text-gray-600 mt-2">Join a community that matches your passion.</p>
                </div>
                {canCreate && (
                    <button
                        onClick={handleCreate}
                        className="flex items-center space-x-2 bg-secondary hover:bg-accent text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
                    >
                        <Plus size={20} />
                        <span>Create Club</span>
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {clubs.map((club) => (
                    <div key={club._id} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 flex flex-col group overflow-hidden">
                        <div className={`h-48 relative overflow-hidden ${(club.name && (club.name.toLowerCase().includes("gdg") || club.name.toLowerCase().includes("google")))
                            ? "bg-white flex items-center justify-center border-b border-gray-100"
                            : (club.name && (club.name.toLowerCase().includes("foreign") || club.name.toLowerCase().includes("language")))
                                ? "bg-[#05445E] flex items-center justify-center"
                                : (club.name && club.name.toLowerCase().includes("vertex"))
                                    ? "bg-black flex items-center justify-center border-b border-gray-900"
                                    : "bg-gray-100"
                            }`}>
                            <img
                                src={
                                    (club.name && (club.name.toLowerCase().includes("gdg") || club.name.toLowerCase().includes("google")))
                                        ? gdgBranding
                                        : (club.name && (club.name.toLowerCase().includes("foreign") || club.name.toLowerCase().includes("language")))
                                            ? flcLogo
                                            : (club.name && club.name.toLowerCase().includes("vertex"))
                                                ? vertexLogo
                                                : (club.image || 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')
                                }
                                alt={club.name}
                                className={`w-full h-full ${(club.name && (club.name.toLowerCase().includes("gdg") || club.name.toLowerCase().includes("google")))
                                    ? "object-contain p-6"
                                    : (club.name && (club.name.toLowerCase().includes("foreign") || club.name.toLowerCase().includes("language")))
                                        ? "object-contain p-2"
                                        : (club.name && club.name.toLowerCase().includes("vertex"))
                                            ? "object-contain p-2"
                                            : "object-cover transform group-hover:scale-105 transition-transform duration-500"
                                    }`}
                            />
                            {/* Edit Button for Coordinator/Admin */}
                            {canCreate && (user.role === 'admin' || (user.id === club.coordinator?._id || user.id === club.coordinator)) && (
                                <button
                                    onClick={() => handleEdit(club)}
                                    className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full text-secondary hover:bg-white transition-colors shadow-sm"
                                    title="Edit Club"
                                >
                                    <Edit size={16} />
                                </button>
                            )}
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{club.name}</h3>


                            <div className="flex flex-col gap-3 mt-auto pt-4 border-t border-gray-100">
                                <div className="flex items-center justify-between text-sm text-gray-500">
                                    <div className="flex items-center">
                                        <Users size={16} className="mr-1" />
                                        <span>{club.members ? club.members.length : 'View'} Members</span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    {/* View Details / Join Button */}
                                    <div className="flex gap-2">
                                        <Link
                                            to={`/clubs/${club._id}`}
                                            className="flex-1 flex items-center justify-center bg-secondary hover:bg-accent text-white py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
                                        >
                                            View Details & Join <ArrowRight size={14} className="ml-1" />
                                        </Link>
                                    </div>

                                    {/* Event/Activity Link */}
                                    {club.activityLink ? (
                                        <a
                                            href={club.activityLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full flex items-center justify-center bg-white border border-secondary text-secondary hover:bg-secondary hover:text-white py-2 rounded-lg text-sm font-medium transition-all"
                                        >
                                            Register for Event <ExternalLink size={14} className="ml-1" />
                                        </a>
                                    ) : (
                                        <button disabled className="w-full text-center bg-gray-50 text-gray-400 py-2 rounded-lg text-sm font-medium border border-gray-100 cursor-not-allowed">
                                            Current No Events
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Create/Edit Club Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-8 shadow-2xl">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">
                            {isEditing ? 'Edit Club' : 'Create New Club'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Club Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full rounded-lg border border-gray-400 focus:ring-secondary focus:border-secondary text-gray-900"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <textarea
                                    required
                                    rows="4"
                                    className="w-full rounded-lg border border-gray-400 focus:ring-secondary focus:border-secondary text-gray-900"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                                <input
                                    type="text"
                                    className="w-full rounded-lg border border-gray-400 focus:ring-secondary focus:border-secondary text-gray-900"
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                    placeholder="https://example.com/image.jpg"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Registration Link / Form</label>
                                <input
                                    type="text"
                                    className="w-full rounded-lg border-gray-300 focus:ring-secondary focus:border-secondary text-gray-900"
                                    value={formData.registrationLink}
                                    onChange={(e) => setFormData({ ...formData, registrationLink: e.target.value })}
                                    placeholder="https://forms.google.com/..."
                                />
                            </div>
                            <div className="flex justify-end space-x-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-secondary hover:bg-accent text-white rounded-lg transition-colors"
                                >
                                    {isEditing ? 'Update Club' : 'Create Club'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Clubs;
