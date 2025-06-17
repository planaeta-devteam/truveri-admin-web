export interface TableColumnsType<T> {
  header: string;
  key: keyof T;
  render?: (row: T, index: number) => React.ReactNode;
  width?: string;
  textAlign?: string;
  customEmptyValue?: React.ReactNode;
}
