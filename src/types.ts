export interface Form {
    id: string;
    name: string;
    description?: string;
    createdAt: string;
  }

  export interface User {
    id: number;
    name: string;
    email: string;
    username?: string;
    phone?: string;
    website?: string;
    role?: string;
    city?: string;

  }
  