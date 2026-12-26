export interface IState {
  id: number;
  status: string;
}

export type ICreateState = Omit<IState, "id">;