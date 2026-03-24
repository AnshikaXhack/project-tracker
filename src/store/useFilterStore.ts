// import { create } from "zustand";

// interface Filters {
//   status: string[];
//   priority: string[];
//   assignee: string[];
// }

// interface FilterState {
//   filters: Filters;
//   setFilters: (f: Partial<Filters>) => void;
//   clearFilters: () => void;
// }

// export const useFilterStore = create<FilterState>((set) => ({
//   filters: {
//     status: [],
//     priority: [],
//     assignee: [],
//   },

//   setFilters: (f) =>
//     set((state) => ({
//       filters: { ...state.filters, ...f },
//     })),

//   clearFilters: () =>
//     set({
//       filters: { status: [], priority: [], assignee: [] },
//     }),
// }));
import { create } from "zustand";

type Filters = {
  status: string[];
  priority: string[];
  assignee: string[];
};

type FilterState = {
  filters: Filters;
  setFilters: (f: Partial<Filters>) => void;
  clearFilters: () => void;
};

export const useFilterStore = create<FilterState>((set) => ({
  filters: {
    status: [],
    priority: [],
    assignee: [],
  },

  setFilters: (f) =>
    set((state) => ({
      filters: {
        ...state.filters,
        ...f,
      },
    })),

  clearFilters: () =>
    set({
      filters: {
        status: [],
        priority: [],
        assignee: [],
      },
    }),
}));