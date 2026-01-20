export interface PaginatedRequest {
  page: number;
  pageSize: number;
  searchTerm?: string;
  sortColumn?: string;
  sortOrder?: string;
}


