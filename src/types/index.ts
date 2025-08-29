export type User = {
  id: number;
}

export type Puppy = {
  id: number;
  name: string;
  imageUrl: string;
  trait: string;
  likedBy: User["id"][];
}