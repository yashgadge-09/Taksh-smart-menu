import { supabase } from "./supabaseClient";

export async function getDishes() {
  const { data, error } = await supabase
    .from("dishes")
    .select("*")

  if (error) {
    console.error(error)
    return []
  }

  return data.map((dish) => ({
    ...dish,
    name: {
      en: dish.name_en,
      hi: dish.name_hi,
      mr: dish.name_mr
    }
  }))
}

  
export async function addDish(dish: any) {
    const { data, error } = await supabase
      .from("dishes")
      .insert([dish]);
  
    if (error) {
      console.error("Error adding dish:", error);
      return null;
    }
  
    return data;
  }