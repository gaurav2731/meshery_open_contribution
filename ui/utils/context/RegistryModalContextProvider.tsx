import React, { useState } from 'react';

interface RegistryModalParams {
  tab?: string;
  searchText?: string;
  selectedItemUUID?: string;
}

interface RegistryModalContextValue {
  open: boolean;
  openModal: () => void;
  closeModal: () => void;
  openModalWithParams: (params?: RegistryModalParams) => void;
  selectedView: string;
  setSelectedView: (view: string) => void;
  searchText: string;
  setSearchText: (text: string) => void;
  selectedItemUUID: string;
  setSelectedItemUUID: (uuid: string) => void;
}

export const RegistryModalContext = React.createContext<RegistryModalContextValue>({
  open: false,
  openModal: () => {},
  closeModal: () => {},
  openModalWithParams: () => {},
  selectedView: '',
  setSelectedView: () => {},
  searchText: '',
  setSearchText: () => {},
  selectedItemUUID: '',
  setSelectedItemUUID: () => {},
});

const RegistryModalContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [registryModal, setRegistryModal] = useState(false);
  const [selectedView, setSelectedView] = useState('Models');
  const [searchText, setSearchText] = useState('');
  const [selectedItemUUID, setSelectedItemUUID] = useState('');

  const openModalWithParams = (params: RegistryModalParams = {}) => {
    if (params.tab) setSelectedView(params.tab);
    if (params.searchText) setSearchText(params.searchText);
    if (params.selectedItemUUID) setSelectedItemUUID(params.selectedItemUUID);
    setRegistryModal(true);
  };

  const closeModal = () => {
    setRegistryModal(false);
    setSelectedView('Models');
    setSearchText('');
    setSelectedItemUUID('');
  };

  return (
    <RegistryModalContext.Provider
      value={{
        open: registryModal,
        openModal: () => setRegistryModal(true),
        closeModal,
        openModalWithParams,
        selectedView,
        setSelectedView: (view) => {
          setSelectedView(view);
        },
        searchText,
        setSearchText,
        selectedItemUUID,
        setSelectedItemUUID,
      }}
    >
      {children}
    </RegistryModalContext.Provider>
  );
};

export default RegistryModalContextProvider;
