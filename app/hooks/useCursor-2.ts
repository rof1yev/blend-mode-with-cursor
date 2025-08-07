import { create } from "zustand";

type Store = {
  isHover: boolean;
  setHover: (value: boolean) => void;
};

export const useCursor2 = create<Store>()((set) => ({
  isHover: false,
  setHover: (val: boolean) => set(() => ({ isHover: val })),
}));
