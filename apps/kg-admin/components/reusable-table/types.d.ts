export type TableProps = {
  columns: TableColumn[];
  children: ReactNode;
  classHead: string;
  classBody: string;
  MainTableSort?: (header: string) => void; // Menambahkan properti onSort
};
