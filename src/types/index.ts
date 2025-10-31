export type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
};

export type Room = {
  _id: string;
  name: string;
  createdBy: User;
  members: User[];
  admins: User[];
};

export type Message = {
  _id?: string;
  roomId: string;
  senderId: User | string;
  content: string;
  createdAt?: string;
  updatedAt?: string;
};
