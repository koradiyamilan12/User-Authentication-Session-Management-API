export interface ISession {
  id?: string;
  token: string;
  expiresAt: Date;
  userId: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
}

export interface ISessionCreate {
  token: string;
  expiresAt: Date;
  userId: string;
}
