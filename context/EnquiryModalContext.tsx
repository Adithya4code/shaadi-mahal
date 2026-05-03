"use client";
import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

interface EnquiryModalContextType {
  isOpen: boolean;
  open: (source?: string) => void;
  close: () => void;
  source: string;
}

const EnquiryModalContext = createContext<EnquiryModalContextType>({
  isOpen: false,
  open: () => {},
  close: () => {},
  source: "",
});

export function EnquiryModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState("");

  const open = useCallback((src = "") => {
    setSource(src);
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = "";
  }, []);

  return (
    <EnquiryModalContext.Provider value={{ isOpen, open, close, source }}>
      {children}
    </EnquiryModalContext.Provider>
  );
}

export const useEnquiryModal = () => useContext(EnquiryModalContext);
