export interface ItemType {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
  description: string | null;
  archived: boolean;
  url: string | null;
  starred: boolean;
  favorite: boolean;
  userId: string;
}
