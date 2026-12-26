import { supabase } from "../../../services/supabase";
import type { IState, ICreateState } from "../types";

// GET ALL STATES
export const getStates = async (): Promise<IState[]> => {
  const { data, error } = await supabase
    .from("states")
    .select("*")
    .order("status", { ascending: true });

  if (error) throw error;

  return data;
};

// GET STATE BY ID
export const getStateById = async (id: number): Promise<IState> => {
  const { data, error } = await supabase
    .from("states")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
};

// CREATE STATE
export const createState = async (
  state: ICreateState,
): Promise<IState> => {
  const { data, error } = await supabase
    .from("states")
    .insert(state)
    .select()
    .single();

  if (error) throw error;

  return data;
};

// UPDATE STATE
export const updateState = async (
  id: number,
  state: Partial<ICreateState>,
): Promise<IState> => {
  const { data, error } = await supabase
    .from("states")
    .update(state)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
};

// DELETE STATE
export const deleteState = async (id: number): Promise<void> => {
  const { error } = await supabase
    .from("states")
    .delete()
    .eq("id", id);

  if (error) throw error;
};