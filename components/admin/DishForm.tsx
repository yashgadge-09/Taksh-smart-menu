'use client'

import { useRouter } from 'next/navigation'
import { addDish, updateDish } from "@/lib/database"
import { useState } from "react"

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
type DishFormProps = {
  categories: Array<{ id: string; name: string }>
  mode?: "add" | "edit"
  dishId?: string
  initialDish?: any
}

export function DishForm({ categories, mode = "add", dishId, initialDish }: DishFormProps) {
  const router = useRouter()
  const [categoryValue, setCategoryValue] = useState<string>(() => String(initialDish?.category_id ?? ""))
  const [spiceValue, setSpiceValue] = useState<string>(() => String(initialDish?.spice_level ?? ""))
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
  
    const formData = new FormData(event.currentTarget)

    const num = (key: string) => {
      const raw = formData.get(key)
      if (raw === null) return null
      const n = Number(raw)
      if (!Number.isFinite(n)) return null
      // Round to avoid Postgres integer syntax errors like "3.8"
      return Math.round(n)
    }

    const dish: any = {
      name_en: formData.get("nameEn") || null,
      name_hi: formData.get("nameHi") || null,
      name_mr: formData.get("nameMr") || null,
      price: num("price"),
      category_id: formData.get("categoryId") || null,
      spice_level: formData.get("spiceLevel") || null,
      serves: num("serves"),
      image_url: formData.get("imageUrl") || null,
      chef_note: formData.get("chefsNote") || null,
      ingredients: formData.get("ingredients") || null,
      calories: num("calories"),
      protein: num("protein"),
      fat: num("fat"),
      carbs: num("carbs"),
      fibre: num("fibre"),
    }

    // #region agent log
    fetch('/api/agent-log',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionId:'711132',runId:'run2',hypothesisId:'IMG3',location:'components/admin/DishForm.tsx:handleSubmit',message:'DishForm submit snapshot',data:{categoryIdFromForm:String(formData.get('categoryId')??''),spiceFromForm:String(formData.get('spiceLevel')??''),imageUrlPreview:String(formData.get('imageUrl')??'').slice(0,160),categoryState:categoryValue,spiceState:spiceValue,price:num('price'),serves:num('serves'),hasNameEn:!!formData.get('nameEn')},timestamp:Date.now()})}).catch(()=>{});
    // #endregion

    const result =
      mode === "edit" && dishId
        ? await updateDish(dishId, dish)
        : await addDish(dish)
    if (!result) {
      alert(
        mode === "edit"
          ? "Failed to update dish. Please check your Supabase table columns / RLS."
          : "Failed to add dish. Please check your Supabase table columns / RLS.",
      )
      return
    }

    alert(mode === "edit" ? "Dish updated successfully!" : "Dish added successfully!")
    router.push("/admin/menu")
  }

  

  return (
    <Card className="border-border/70">
      <form onSubmit={handleSubmit}>
        <CardHeader className="pb-3">
          <CardTitle className="font-serif text-lg">Dish details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="name-en">Dish Name (English)</Label>
              <Input
                id="name-en"
                name="nameEn"
                placeholder="Paneer Tikka"
                defaultValue={initialDish?.name_en ?? ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name-hi">Dish Name (Hindi)</Label>
              <Input
                id="name-hi"
                name="nameHi"
                placeholder="पनीर टिक्का"
                defaultValue={initialDish?.name_hi ?? ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name-mr">Dish Name (Marathi)</Label>
              <Input
                id="name-mr"
                name="nameMr"
                placeholder="पनीर टिक्का"
                defaultValue={initialDish?.name_mr ?? ""}
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                name="price"
                type="number"
                min={0}
                step="1"
                placeholder="280"
                defaultValue={initialDish?.price ?? ""}
              />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={categoryValue} onValueChange={setCategoryValue}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <input type="hidden" name="categoryId" value={categoryValue} />
            </div>
            <div className="space-y-2">
              <Label>Spice Level</Label>
              <Select value={spiceValue} onValueChange={setSpiceValue}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select spice level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mild">Mild</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="spicy">Spicy</SelectItem>
                </SelectContent>
              </Select>
              <input type="hidden" name="spiceLevel" value={spiceValue} />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="serves">Serves how many people</Label>
              <Input
                id="serves"
                name="serves"
                type="number"
                min={1}
                step="1"
                placeholder="2"
                defaultValue={initialDish?.serves ?? ""}
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="image-url">Image URL</Label>
              <Input
                id="image-url"
                name="imageUrl"
                placeholder="https://... or /images/..."
                defaultValue={initialDish?.image_url ?? initialDish?.image ?? ""}
              />
              <p className="text-muted-foreground text-xs">
                Paste a public image URL (Supabase Storage public URL also works).
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="chefs-note">Chef&apos;s Note</Label>
            <Textarea
              id="chefs-note"
              name="chefsNote"
              rows={3}
              placeholder="Soft paneer cubes marinated in yogurt and traditional spices..."
              defaultValue={initialDish?.chef_note ?? ""}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="ingredients">Ingredients</Label>
            <Textarea
              id="ingredients"
              name="ingredients"
              rows={3}
              placeholder="Paneer, bell peppers, yogurt, spices..."
              defaultValue={initialDish?.ingredients ?? ""}
            />
          </div>

          <div className="space-y-3">
            <div className="font-medium">Nutritional Information</div>
            <div className="grid gap-4 md:grid-cols-5">
              <div className="space-y-2">
                <Label htmlFor="calories">Calories</Label>
                <Input
                  id="calories"
                  name="calories"
                  type="number"
                  min={0}
                  step="1"
                  placeholder="320"
                  defaultValue={initialDish?.calories ?? ""}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="protein">Protein</Label>
                <Input
                  id="protein"
                  name="protein"
                  type="number"
                  min={0}
                  step="0.1"
                  placeholder="22"
                  defaultValue={initialDish?.protein ?? ""}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fat">Fat</Label>
                <Input
                  id="fat"
                  name="fat"
                  type="number"
                  min={0}
                  step="0.1"
                  placeholder="18"
                  defaultValue={initialDish?.fat ?? ""}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="carbs">Carbs</Label>
                <Input
                  id="carbs"
                  name="carbs"
                  type="number"
                  min={0}
                  step="0.1"
                  placeholder="14"
                  defaultValue={initialDish?.carbs ?? ""}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fibre">Fibre</Label>
                <Input
                  id="fibre"
                  name="fibre"
                  type="number"
                  min={0}
                  step="0.1"
                  placeholder="3"
                  defaultValue={initialDish?.fibre ?? ""}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl bg-muted/40 px-3 py-2">
            <div>
              <Label htmlFor="highly-reordered">Highly Reordered</Label>
              <p className="text-muted-foreground text-xs">
                Mark this dish as a top favourite on the menu.
              </p>
            </div>
            <Switch id="highly-reordered" name="highlyReordered" />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2 border-t border-border/70 bg-background/40 px-6 py-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push('/admin/menu')}
          >
            Cancel
          </Button>
          <Button type="submit">Save Dish</Button>
        </CardFooter>
      </form>
    </Card>
  )
}

