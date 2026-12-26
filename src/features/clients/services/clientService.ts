import { supabase } from "../../../services/supabase";
import type { IClient, ICreateClient } from "../types/clients";

// GET ALL CLIENTS
export const getClients = async (): Promise<IClient[]> => {
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .order("id", { ascending: true });

  if (error) throw error;

  return data;
};

// GET CLIENT BY ID
export const getClientById = async (id: number): Promise<IClient> => {
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
};

// CREATE CLIENT
export const createClient = async (client: ICreateClient): Promise<IClient> => {
  const { data, error } = await supabase
    .from("clients")
    .insert(client)
    .select()
    .single();

  if (error) throw error;

  return data;
};

// UPDATE CLIENT
export const updateClient = async (
  id: number,
  client: Partial<ICreateClient>,
): Promise<IClient> => {
  const { data, error } = await supabase
    .from("clients")
    .update(client)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
};

// DELETE CLIENT
export const deleteClient = async (id: number): Promise<void> => {
  const { error } = await supabase.from("clients").delete().eq("id", id);

  if (error) throw error;
};

// SEARCH CLIENTS
export const searchClients = async (search: string): Promise<IClient[]> => {
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .or(`ci.ilike.%${search}%,name.ilike.%${search}%,last_name.ilike.%${search}%`)
    .order("name", { ascending: true });

  if (error) throw error;

  return data;
};