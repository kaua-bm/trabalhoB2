export type Field = {
  id: number;        // timestamp id
  label: string;
};

export type FormItem = {
  id: number;
  title: string;
  description?: string;
  fields: Field[];
  createdAt: string;
};
