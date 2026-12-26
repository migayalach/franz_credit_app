export interface IPercent {
  id: number;
  percent: number;
}

export type ICreatePercent = Omit<IPercent, "id">;