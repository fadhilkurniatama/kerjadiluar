import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { Dialog } from "@headlessui/react";
import Avatar from "react-avatar";

// Custom debounce function
function useDebounce<T extends (...args: any[]) => void>(callback: T, delay: number) {
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  return useCallback(
    (...args: Parameters<T>) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  );
}

const LoadingSpinner = () => (
  <div className="flex justify-center items-center py-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
  </div>
);

const StartNewChatModal = ({ 
  isNewChatModalOpen, 
  setIsNewChatModalOpen,
  onStartChat,
  socketService,
}: { 
  isNewChatModalOpen: boolean, 
  setIsNewChatModalOpen: (arg0: boolean) => void,
  onStartChat: (contact: any) => void,
  socketService: any,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedContact, setSelectedContact] = useState<{ 
    id: string, 
    full_name: string, 
    email: string,
    avatar: string,
    subjects: any[]
  } | null>(null);

  const [filteredContacts, setFilteredContacts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [isSocketReady, setIsSocketReady] = useState(false);

  useEffect(() => {
    const checkSocketReady = () => {
      if (socketService.isConnected()) {
        setIsSocketReady(true);
      } else {
        setTimeout(checkSocketReady, 100); // Check again after 100ms
      }
    };

    checkSocketReady();
  }, [socketService]);

  useEffect(() => {
    if (isSocketReady) {
      console.log("Setting up onChatListStudents listener");
      
      const handleChatListStudents = (response: any) => {
        console.log("Received chatListStudents response:", response);
        
        if (response.code === 200) {
          console.log("Filtered contacts:", response.data);
          setFilteredContacts(response.data);
          setResponseMessage(response.data.length === 0 ? response.message : "");
        } else {
          setResponseMessage(response.message || "An error occurred");
          setFilteredContacts([]);
        }
        setIsLoading(false);
      };

      socketService.onChatListStudents(handleChatListStudents);

      // Cleanup function
      return () => {
        console.log("Removing onChatListStudents listener");
        socketService.off('chatListStudents', handleChatListStudents);
      };
    }
  }, [socketService, isSocketReady]);

  const getStudents = useCallback((query: string) => {
    if (isNewChatModalOpen && query.length >= 3 && isSocketReady) {
      console.log("Searching for students with query:", query);
      setIsLoading(true);
      setResponseMessage("");
      socketService.getStudents(query);
    } else {
      setFilteredContacts([]);
      setIsLoading(false);
    }
  }, [socketService, isNewChatModalOpen, isSocketReady]);

  const debouncedGetStudents = useDebounce(getStudents, 1000);

  useEffect(() => {
    if (isNewChatModalOpen && isSocketReady) {
      debouncedGetStudents(searchTerm);
    }
  }, [searchTerm, debouncedGetStudents, isNewChatModalOpen, isSocketReady]);

  const handleStartChat = () => {
    if (selectedContact && selectedContact.id) {
      console.log(`Starting chat with ${selectedContact.full_name}`);
      onStartChat(selectedContact);
      resetAndClose();
    }
  };

  const resetAndClose = () => {
    setSearchTerm("");
    setSelectedContact(null);
    setFilteredContacts([]);
    setIsLoading(false);
    setResponseMessage("");
    setIsNewChatModalOpen(false);
  };

  useEffect(() => {
    if (!isNewChatModalOpen) {
      resetAndClose();
    }
  }, [isNewChatModalOpen]);

  return (
    <Dialog
      open={isNewChatModalOpen} 
      onClose={resetAndClose}
      className="fixed inset-0 z-[99] overflow-y-auto"
    >
      <div className="flex items-center justify-center min-h-screen px-4 text-center">
        <Dialog.Overlay className="fixed inset-0 bg-black opacity-30" />

        <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
          <Dialog.Title className="text-lg font-medium leading-6 text-gray-900 mb-4 pb-4 border-b-2 border-b-slate-200">
            Mulai Chat Baru
          </Dialog.Title>
          <p className="text-md text-gray-800">Ketik nama teman kamu untuk memulai chat.</p>
          <p className="mb-4 text-md text-gray-800">Kontak akan menampilkan maksimal 5 pelajar dengan kata kunci.</p>
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => {
              setIsLoading(true);
              setSelectedContact(null);
              setSearchTerm(e.target.value)
            }}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:italic" 
            placeholder="Ketik nama teman kamu di sini ..."
          />
          <div className="max-h-80 overflow-y-auto mb-4">
            {isLoading ? (
              <LoadingSpinner />
            ) : searchTerm.length < 3 ? (
              <div className="text-center text-gray-800 py-4">Ketik minimal 3 karakter untuk mencari</div>
            ) : responseMessage ? (
              <div className="text-center text-gray-500 py-4">{responseMessage}</div>
            ) : filteredContacts.length > 0 ? (
              filteredContacts.map(contact => (
                <label 
                  key={contact.id}
                  className={`flex gap-3 items-center p-3 cursor-pointer rounded-lg ${selectedContact?.id === contact.id ? 'bg-blue-100 hover:bg-blue-200' : 'hover:bg-gray-100'}`}
                >
                  <div className="bg-neutral-100 flex items-center justify-center overflow-hidden rounded-md h-9 w-9 cursor-pointer group">
                    {contact?.avatar ? (
                      <Image
                        src={contact.avatar}
                        alt={contact.full_name}
                        width={40}
                        height={40}
                        className="bg-white h-9 w-9 flex text-neutral-600 items-center justify-center font-[700] bg-center"
                      />
                    ) : (
                      <Avatar 
                        name={contact.full_name}
                        size="40"
                        round={false}
                      />
                    )}
                  </div>
                  <div className="flex justify-between items-center w-full">
                    <div>
                      <div className="font-medium capitalize">{contact.full_name}</div>
                      <div className="text-sm text-gray-600">Pelajar sejak {contact.join_since}</div>
                    </div>
                    <input
                      type="radio"
                      name="contact"
                      value={contact.id}
                      checked={selectedContact?.id === contact.id}
                      onChange={() => setSelectedContact(contact)}
                      className="form-radio h-4 w-4 text-blue-600 mr-3"
                    />
                  </div>
                </label>
              ))
            ) : null}
          </div>
          {selectedContact && (
            <div className="mb-4 p-3 bg-gray-100 rounded-lg">
              <h4 className="font-medium mb-2">Studi kamu yang sama dengan <span className="capitalize">{selectedContact.full_name}</span>:</h4>
              {selectedContact.subjects.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {selectedContact.subjects.map((subject, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {subject.name}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-600">Tidak ada Studi yang sama.</p>
              )}
            </div>
          )}
          <div className="flex justify-end space-x-2 border-t-2 pt-4">
            <button 
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
              onClick={resetAndClose}
            >
              Batal
            </button>
            <button 
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedContact && selectedContact.id
                  ? 'bg-blue-500 text-white hover:bg-blue-600'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              onClick={handleStartChat}
              disabled={!selectedContact || !selectedContact.id}
            >
              Mulai Chat
            </button>
          </div>
        </div>
      </div>
    </Dialog>
  );
};

export default StartNewChatModal;