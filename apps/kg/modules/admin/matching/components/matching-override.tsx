'use client';

import { useState } from 'react';
import { Search, Plus, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onAssign: (participantId: string, lowonganId: string) => void;
}

// Mock data untuk dropdown
const MOCK_PARTICIPANTS = [
  { id: 'p1', name: 'Ahmad Rizki', email: 'ahmad.rizki@email.com' },
  { id: 'p2', name: 'Siti Nurhaliza', email: 'siti.nur@email.com' },
  { id: 'p3', name: 'Budi Santoso', email: 'budi.santoso@email.com' },
  { id: 'p4', name: 'Dewi Lestari', email: 'dewi.lestari@email.com' },
  { id: 'p5', name: 'Eko Prasetyo', email: 'eko.prasetyo@email.com' },
];

const MOCK_LOWONGAN = [
  {
    id: 'l1',
    title: 'Factory Worker - Electronics',
    company: 'Sony Manufacturing',
  },
  {
    id: 'l2',
    title: 'Care Worker - Elderly Care',
    company: 'Nihon Care Center',
  },
  { id: 'l3', title: 'Construction Worker', company: 'Takenaka Corporation' },
  { id: 'l4', title: 'Restaurant Staff', company: 'Yoshinoya Chain' },
  { id: 'l5', title: 'Automotive Assembly', company: 'Toyota Motor' },
];

export function MatchingOverride({ isOpen, onClose, onAssign }: Props) {
  const [selectedParticipant, setSelectedParticipant] = useState('');
  const [selectedLowongan, setSelectedLowongan] = useState('');
  const [participantSearch, setParticipantSearch] = useState('');
  const [lowonganSearch, setLowonganSearch] = useState('');
  const [showParticipantDropdown, setShowParticipantDropdown] = useState(false);
  const [showLowonganDropdown, setShowLowonganDropdown] = useState(false);

  const filteredParticipants = MOCK_PARTICIPANTS.filter(
    (p) =>
      p.name.toLowerCase().includes(participantSearch.toLowerCase()) ||
      p.email.toLowerCase().includes(participantSearch.toLowerCase())
  );

  const filteredLowongan = MOCK_LOWONGAN.filter(
    (l) =>
      l.title.toLowerCase().includes(lowonganSearch.toLowerCase()) ||
      l.company.toLowerCase().includes(lowonganSearch.toLowerCase())
  );

  const handleAssign = () => {
    if (selectedParticipant && selectedLowongan) {
      onAssign(selectedParticipant, selectedLowongan);
      handleClose();
    }
  };

  const handleClose = () => {
    setSelectedParticipant('');
    setSelectedLowongan('');
    setParticipantSearch('');
    setLowonganSearch('');
    setShowParticipantDropdown(false);
    setShowLowonganDropdown(false);
    onClose();
  };

  const selectParticipant = (participant: (typeof MOCK_PARTICIPANTS)[0]) => {
    setSelectedParticipant(participant.id);
    setParticipantSearch(`${participant.name} (${participant.email})`);
    setShowParticipantDropdown(false);
  };

  const selectLowongan = (lowongan: (typeof MOCK_LOWONGAN)[0]) => {
    setSelectedLowongan(lowongan.id);
    setLowonganSearch(`${lowongan.title} - ${lowongan.company}`);
    setShowLowonganDropdown(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium">Manual Assignment Matching</h3>
          <button
            onClick={handleClose}
            className="p-1 text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Participant Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pilih Peserta
            </label>
            <div className="relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Cari peserta..."
                  value={participantSearch}
                  onChange={(e) => {
                    setParticipantSearch(e.target.value);
                    setShowParticipantDropdown(true);
                    if (!e.target.value) setSelectedParticipant('');
                  }}
                  onFocus={() => setShowParticipantDropdown(true)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {showParticipantDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {filteredParticipants.length > 0 ? (
                    filteredParticipants.map((participant) => (
                      <button
                        key={participant.id}
                        onClick={() => selectParticipant(participant)}
                        className="w-full px-4 py-2 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                      >
                        <div className="font-medium">{participant.name}</div>
                        <div className="text-sm text-gray-500">
                          {participant.email}
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-2 text-gray-500">
                      Tidak ada peserta ditemukan
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Lowongan Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pilih Lowongan
            </label>
            <div className="relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Cari lowongan..."
                  value={lowonganSearch}
                  onChange={(e) => {
                    setLowonganSearch(e.target.value);
                    setShowLowonganDropdown(true);
                    if (!e.target.value) setSelectedLowongan('');
                  }}
                  onFocus={() => setShowLowonganDropdown(true)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {showLowonganDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {filteredLowongan.length > 0 ? (
                    filteredLowongan.map((lowongan) => (
                      <button
                        key={lowongan.id}
                        onClick={() => selectLowongan(lowongan)}
                        className="w-full px-4 py-2 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                      >
                        <div className="font-medium">{lowongan.title}</div>
                        <div className="text-sm text-gray-500">
                          {lowongan.company}
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-2 text-gray-500">
                      Tidak ada lowongan ditemukan
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Assignment Preview */}
          {selectedParticipant && selectedLowongan && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">
                Preview Assignment
              </h4>
              <div className="text-sm text-blue-800">
                <div>
                  <strong>Peserta:</strong> {participantSearch}
                </div>
                <div>
                  <strong>Lowongan:</strong> {lowonganSearch}
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3">
            <button
              onClick={handleClose}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              Batal
            </button>
            <button
              onClick={handleAssign}
              disabled={!selectedParticipant || !selectedLowongan}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Assign Manual</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
