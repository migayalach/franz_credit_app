export interface IClient {
  id: number
  name: string
  last_name: string
  ci: string
  phone: string | null
  reference_phone: string | null
}

export type ICreateClient = Omit<IClient, 'id'>