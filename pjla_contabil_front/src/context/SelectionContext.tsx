import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

interface SelectionContextValue {
  empresaSelecionada: any | null;
  tomadorSelecionado: any | null;
  setEmpresaSelecionada: (value: any | null) => void;
  setTomadorSelecionado: (value: any | null) => void;
}

const SelectionContext = createContext<SelectionContextValue | undefined>(undefined);

const EMPRESA_STORAGE_KEY = 'pjla.empresaSelecionada';
const TOMADOR_STORAGE_KEY = 'pjla.tomadorSelecionado';

export const SelectionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [empresaSelecionada, setEmpresaSelecionadaState] = useState<any | null>(null);
  const [tomadorSelecionado, setTomadorSelecionadoState] = useState<any | null>(null);

  useEffect(() => {
    try {
      const storedEmpresa = localStorage.getItem(EMPRESA_STORAGE_KEY);
      const storedTomador = localStorage.getItem(TOMADOR_STORAGE_KEY);

      if (storedEmpresa) {
        setEmpresaSelecionadaState(JSON.parse(storedEmpresa));
      }

      if (storedTomador) {
        setTomadorSelecionadoState(JSON.parse(storedTomador));
      }
    } catch (error) {
      console.warn('Não foi possível restaurar seleção salva:', error);
    }
  }, []);

  const setEmpresaSelecionada = (value: any | null) => {
    setEmpresaSelecionadaState(value);
    if (value) {
      localStorage.setItem(EMPRESA_STORAGE_KEY, JSON.stringify(value));
      return;
    }

    localStorage.removeItem(EMPRESA_STORAGE_KEY);
  };

  const setTomadorSelecionado = (value: any | null) => {
    setTomadorSelecionadoState(value);
    if (value) {
      localStorage.setItem(TOMADOR_STORAGE_KEY, JSON.stringify(value));
      return;
    }

    localStorage.removeItem(TOMADOR_STORAGE_KEY);
  };

  const value = useMemo(
    () => ({
      empresaSelecionada,
      tomadorSelecionado,
      setEmpresaSelecionada,
      setTomadorSelecionado,
    }),
    [empresaSelecionada, tomadorSelecionado],
  );

  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>;
};

export const useSelection = () => {
  const context = useContext(SelectionContext);

  if (!context) {
    throw new Error('useSelection deve ser usado dentro de SelectionProvider');
  }

  return context;
};
