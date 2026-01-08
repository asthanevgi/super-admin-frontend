import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import ViewRequestModal from './ViewRequestModal';

export default function VerificationTable() {
  const [searchValue, setSearchValue] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const tableData = [
    {
      id: 1,
      name: 'Navelim Panchayat',
      district: 'South',
      submittedDate: '02 - 01 - 26',
      status: 'Rejected',
      inchargePerson: 'Mr. John Doe',
      location: 'Village Navelim, South Goa',
      estHouseholds: '5,000',
      estLabours: '25',
      phoneNumber: '9876543210',
      emailAddress: 'navelim@gov.com',
      website: '-',
      documents: [
        { id: 1, name: 'Incharge Person ID Proof', type: 'pdf' },
        { id: 2, name: 'Panchayat Registration Letter', type: 'pdf' },
      ],
    },
    {
      id: 2,
      name: 'Daverlem Panchayat',
      district: 'South',
      submittedDate: '02 - 01 - 26',
      status: 'Verified',
      inchargePerson: 'Mr. Ravi Kumar',
      location: 'Village Daverlem, South Goa',
      estHouseholds: '7,500',
      estLabours: '35',
      phoneNumber: '9876543211',
      emailAddress: 'daverlem@gov.com',
      website: '-',
      documents: [
        { id: 1, name: 'Incharge Person ID Proof', type: 'pdf' },
        { id: 2, name: 'Panchayat Registration Letter', type: 'pdf' },
      ],
    },
    {
      id: 3,
      name: 'Aquem Baixo Panchayat',
      district: 'South',
      submittedDate: '02 - 01 - 26',
      status: 'Verified',
      inchargePerson: 'Ms. Priya Singh',
      location: 'Village Aquem Baixo, South Goa',
      estHouseholds: '8,000',
      estLabours: '40',
      phoneNumber: '9876543212',
      emailAddress: 'aquem@gov.com',
      website: '-',
      documents: [
        { id: 1, name: 'Incharge Person ID Proof', type: 'pdf' },
        { id: 2, name: 'Panchayat Registration Letter', type: 'pdf' },
      ],
    },
    {
      id: 4,
      name: 'Varca Panchayat',
      district: 'South',
      submittedDate: '02 - 01 - 26',
      status: 'Pending',
      inchargePerson: 'Mr. Suresh Kamat',
      location: 'Village Panchayat Varca, Fatrade, Varca, Goa 403721',
      estHouseholds: '10,200',
      estLabours: '50',
      phoneNumber: '9876543224',
      emailAddress: 'varca@gov.com',
      website: '-',
      documents: [
        { id: 1, name: 'Incharge Person ID Proof', type: 'pdf' },
        { id: 2, name: 'Panchayat Registration Letter', type: 'pdf' },
      ],
    },
  ];

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'Rejected':
        return { bg: '#ffe5e5', text: '#d9534f', border: '#f5c6c6' };
      case 'Verified':
        return { bg: '#e8f5e9', text: '#2D6A4F', border: '#c8e6c9' };
      case 'Pending':
        return { bg: '#fff3e0', text: '#f0ad4e', border: '#ffe0b2' };
      default:
        return { bg: '#f5f5f5', text: '#666', border: '#ddd' };
    }
  };

  const handleViewClick = (request) => {
    setSelectedRequest(request);
    setIsViewModalOpen(true);
  };

  const filteredData = tableData.filter(
    (row) =>
      row.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      row.district.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {/* Search and Filter Row */}
        <div className="flex gap-4 mb-6">
          {/* Search Input */}
          <div className="flex-1 relative">
            <Search
              size={18}
              className="absolute left-3 top-3 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search Panchayat"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
            />
          </div>

          {/* Filter Dropdown */}
          <div className="relative w-40">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg flex items-center justify-between hover:bg-gray-50"
            >
              Filter
              <ChevronDown size={16} />
            </button>

            {filterOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-gray-700">
                  by Status
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-gray-700 border-t border-gray-200">
                  by date
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-gray-700 border-t border-gray-200">
                  by district
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="text-left px-4 py-3 text-gray-700 font-semibold text-sm">
                  Panchayat Name
                </th>
                <th className="text-left px-4 py-3 text-gray-700 font-semibold text-sm">
                  District
                </th>
                <th className="text-left px-4 py-3 text-gray-700 font-semibold text-sm">
                  Submitted Date
                </th>
                <th className="text-left px-4 py-3 text-gray-700 font-semibold text-sm">
                  Status
                </th>
                <th className="text-left px-4 py-3 text-gray-700 font-semibold text-sm">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row, index) => {
                const statusColor = getStatusBadgeColor(row.status);
                return (
                  <tr
                    key={row.id}
                    className="border-b border-gray-200 hover:bg-gray-50"
                  >
                    <td className="px-4 py-4 text-gray-800 font-medium text-sm">
                      {row.name}
                    </td>
                    <td className="px-4 py-4 text-gray-600 text-sm">
                      {row.district}
                    </td>
                    <td className="px-4 py-4 text-gray-600 text-sm">
                      {row.submittedDate}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold border inline-block"
                        style={{
                          backgroundColor: statusColor.bg,
                          color: statusColor.text,
                          borderColor: statusColor.border,
                        }}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      {row.status === 'Pending' ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleViewClick(row)}
                            className="px-3 py-1 bg-purple-500 text-white rounded text-xs font-semibold hover:bg-purple-600"
                          >
                            View
                          </button>
                          <button
                            className="px-3 py-1 text-white rounded text-xs font-semibold hover:opacity-90"
                            style={{ backgroundColor: '#2D6A4F' }}
                          >
                            Verify
                          </button>
                          <button className="px-3 py-1 bg-red-500 text-white rounded text-xs font-semibold hover:bg-red-600">
                            Reject
                          </button>
                        </div>
                      ) : row.status === 'Verified' ? (
                        <button
                          onClick={() => handleViewClick(row)}
                          className="px-3 py-1 bg-gray-400 text-white rounded text-xs font-semibold hover:bg-gray-500"
                        >
                          Details
                        </button>
                      ) : (
                        <button
                          onClick={() => handleViewClick(row)}
                          className="px-3 py-1 bg-gray-400 text-white rounded text-xs font-semibold hover:bg-gray-500"
                        >
                          Details
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Request Modal */}
      <ViewRequestModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        requestData={selectedRequest}
      />
    </>
  );
}
