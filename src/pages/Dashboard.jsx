import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import TopHeader from '../components/TopHeader';
import VerificationTable from '../components/VerificationTable';
import AddPanchayatModal from '../components/AddPanchayatModal';

export default function Dashboard({ onPageChange }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar onPageChange={onPageChange} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <TopHeader />
                {/* Breadcrumbs */}
                <div className="px-6 pt-4 pb-2 bg-gray-100 text-sm text-gray-600 border-t border-gray-200">
                    Main &gt; Panchayat Verification &amp; Registration
                </div>
                <div className="flex-1 overflow-auto p-6">
                    {/* Overview Section */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-800 pb-2">
                            Overview
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Total Panchayats Registered */}
                            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
                                <p className="text-sm text-gray-600 mb-2">
                                    Total Panchayats Registered
                                </p>
                                <p className="text-3xl font-bold text-gray-900">25</p>
                            </div>

                            {/* Active Subscription */}
                            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
                                <p className="text-sm text-gray-600 mb-2">
                                    Active Subscription
                                </p>
                                <p className="text-3xl font-bold text-gray-900">20</p>
                            </div>

                            {/* Pending Requests */}
                            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
                                <p className="text-sm text-gray-600 mb-2">
                                    Pending Requests
                                </p>
                                <p className="text-3xl font-bold text-gray-900">5</p>
                            </div>
                        </div>
                    </div>

                    {/* Verification Requests Section */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-800">
                                Verification Requests
                            </h2>
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-medium rounded-md transition"
                            >
                                + Add Panchayat
                            </button>
                        </div>
                        <VerificationTable />
                    </div>
                </div>
            </div>

            {/* Add Panchayat Modal */}
            <AddPanchayatModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}
