import { supabase } from "../../../services/supabase";

export interface IPercent {
  id: number;
  percent: number;
}

export type ICreatePercent = Omit<IPercent, "id">;

// GET ALL PERCENTS
export const getPercents = async (): Promise<IPercent[]> => {
  const { data, error } = await supabase
    .from("percents")
    .select("*")
    .order("percent", { ascending: true });

  if (error) throw error;

  return data;
};

// GET PERCENT BY ID
export const getPercentById = async (id: number): Promise<IPercent> => {
  const { data, error } = await supabase
    .from("percents")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
};

// CREATE PERCENT
export const createPercent = async (
  percent: ICreatePercent,
): Promise<IPercent> => {
  const { data, error } = await supabase
    .from("percents")
    .insert(percent)
    .select()
    .single();

  if (error) throw error;

  return data;
};

// UPDATE PERCENT
export const updatePercent = async (
  id: number,
  percent: Partial<ICreatePercent>,
): Promise<IPercent> => {
  const { data, error } = await supabase
    .from("percents")
    .update(percent)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
};

// DELETE PERCENT
export const deletePercent = async (id: number): Promise<void> => {
  const { error } = await supabase
    .from("percents")
    .delete()
    .eq("id", id);

  if (error) throw error;
};