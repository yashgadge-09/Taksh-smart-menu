import { supabase } from "./supabaseClient";

export async function getCategories() {
  // Try a standard categories table first.
  const primary = await supabase.from("categories").select("id,name")

  // #region agent log
  fetch('http://127.0.0.1:7368/ingest/d34194fc-da68-4fcf-9cfa-cb082c8782b2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'711132'},body:JSON.stringify({sessionId:'711132',runId:'run1',hypothesisId:'M',location:'lib/database.ts:getCategories:categories',message:'getCategories categories-table',data:{ok:!primary.error,count:Array.isArray(primary.data)?primary.data.length:null,errorCode:(primary.error as any)?.code??null,errorMessage:(primary.error as any)?.message??null},timestamp:Date.now()})}).catch(()=>{});
  // #endregion

  if (!primary.error && Array.isArray(primary.data) && primary.data.length > 0) {
    return primary.data as Array<{ id: string; name: string }>
  }

  // Fallback: derive distinct category_ids from dishes table.
  const fallback = await supabase.from("dishes").select("category_id")

  // #region agent log
  fetch('http://127.0.0.1:7368/ingest/d34194fc-da68-4fcf-9cfa-cb082c8782b2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'711132'},body:JSON.stringify({sessionId:'711132',runId:'run1',hypothesisId:'M',location:'lib/database.ts:getCategories:dishesFallback',message:'getCategories dishes fallback',data:{ok:!fallback.error,count:Array.isArray(fallback.data)?fallback.data.length:null,errorCode:(fallback.error as any)?.code??null,errorMessage:(fallback.error as any)?.message??null},timestamp:Date.now()})}).catch(()=>{});
  // #endregion

  if (fallback.error || !Array.isArray(fallback.data)) return []

  const ids = Array.from(
    new Set(
      fallback.data
        .map((r: any) => r?.category_id)
        .filter((v: any) => typeof v === "string" && v.length > 0),
    ),
  )

  return ids.map((id) => ({ id, name: id }))
}

export async function getDishById(id: string) {
  const { data, error } = await supabase.from("dishes").select("*").eq("id", id).maybeSingle()
  if (error) {
    console.error(error)
    return null
  }
  return data
}

export async function getDishes() {
  const { data, error } = await supabase
    .from("dishes")
    .select("*")

  // #region agent log
  fetch('http://127.0.0.1:7368/ingest/d34194fc-da68-4fcf-9cfa-cb082c8782b2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'711132'},body:JSON.stringify({sessionId:'711132',runId:'run1',hypothesisId:'J',location:'lib/database.ts:getDishes',message:'getDishes result',data:{ok:!error,count:Array.isArray(data)?data.length:null,errorCode:(error as any)?.code??null,errorMessage:(error as any)?.message??null},timestamp:Date.now()})}).catch(()=>{});
  // #endregion

  if (error) {
    console.error(error)
    return []
  }

  return (data ?? []).map((dish: any) => {
    const category =
      dish.category ??
      dish.category_name ??
      dish.category_id ??
      dish.category_slug ??
      null

    const spiceLevel = dish.spiceLevel ?? dish.spice_level ?? null

    const image =
      dish.image ??
      dish.image_url ??
      dish.photo_url ??
      dish.photo ??
      dish.imagePath ??
      null

    const description =
      dish.description ??
      dish.short_description ??
      dish.desc ??
      dish.taste ??
      null

    return {
      ...dish,
      category,
      spiceLevel,
      image,
      description,
      serves: dish.serves ?? null,
      name: {
        en: dish.name_en ?? dish.name?.en ?? "",
        hi: dish.name_hi ?? dish.name?.hi ?? "",
        mr: dish.name_mr ?? dish.name?.mr ?? "",
      },
      ingredients: dish.ingredients ?? null,
      chef_note: dish.chef_note ?? null,
      calories: dish.calories ?? null,
      protein: dish.protein ?? null,
      fat: dish.fat ?? null,
      carbs: dish.carbs ?? null,
      fibre: dish.fibre ?? null,
    }
  })
}

  
export async function addDish(dish: any) {
    const attempt = async (payload: any, attemptNo: 1 | 2) => {
      const { data, error } = await supabase
        .from("dishes")
        .insert([payload])
        .select("*")

      // #region agent log
      fetch('http://127.0.0.1:7368/ingest/d34194fc-da68-4fcf-9cfa-cb082c8782b2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'711132'},body:JSON.stringify({sessionId:'711132',runId:'run1',hypothesisId:'K',location:'lib/database.ts:addDish',message:`addDish result (attempt ${attemptNo})`,data:{ok:!error,returnedCount:Array.isArray(data)?data.length:null,errorCode:(error as any)?.code??null,errorMessage:(error as any)?.message??null,errorHint:(error as any)?.hint??null,insertKeys:payload?Object.keys(payload).slice(0,25):null},timestamp:Date.now()})}).catch(()=>{});
      // #endregion

      return { data, error }
    }

    let payload = { ...(dish ?? {}) }
    const first = await attempt(payload, 1)

    if (!first.error) return first.data

    // Retry once if schema cache says a column doesn't exist.
    const code = (first.error as any)?.code
    const msg = String((first.error as any)?.message ?? "")
    if (code === "PGRST204") {
      const m = msg.match(/Could not find the '([^']+)' column/i)
      const missingKey = m?.[1]
      if (missingKey && Object.prototype.hasOwnProperty.call(payload, missingKey)) {
        delete (payload as any)[missingKey]
        const second = await attempt(payload, 2)
        if (!second.error) return second.data
        console.error("Error adding dish:", second.error)
        return null
      }
    }

    console.error("Error adding dish:", first.error)
    return null
  }

export async function updateDish(id: string, patch: any) {
  const { data, error } = await supabase
    .from("dishes")
    .update(patch)
    .eq("id", id)
    .select("*")
  if (error) {
    console.error("Error updating dish:", error)
    return null
  }
  return data
}

export async function deleteDish(id: string) {
  const { error } = await supabase.from("dishes").delete().eq("id", id)
  if (error) {
    console.error("Error deleting dish:", error)
    return false
  }
  return true
}