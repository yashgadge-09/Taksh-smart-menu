'use client'

import { useRouter } from 'next/navigation'
import { addDish } from "@/lib/database"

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
import type { Category } from '@/lib/menu-data'

type DishFormProps = {
  categories: Category[]
}

export function DishForm({ categories }: DishFormProps) {
  const router = useRouter()
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
  
    const formData = new FormData(event.currentTarget)
  
    const dish = {
      name_en: formData.get("nameEn"),
      name_hi: formData.get("nameHi"),
      name_mr: formData.get("nameMr"),
    }
  
    await addDish(dish)
  
    alert("Dish added successfully!")
  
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
              <Input id="name-en" name="nameEn" placeholder="Paneer Tikka" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name-hi">Dish Name (Hindi)</Label>
              <Input id="name-hi" name="nameHi" placeholder="पनीर टिक्का" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name-mr">Dish Name (Marathi)</Label>
              <Input id="name-mr" name="nameMr" placeholder="पनीर टिक्का" />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
              <Input id="price" name="price" type="number" min={0} step="1" placeholder="280" />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Select name="category">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Spice Level</Label>
              <Select name="spiceLevel">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select spice level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mild">Mild</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="spicy">Spicy</SelectItem>
                </SelectContent>
              </Select>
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
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="image">Upload Dish Image</Label>
              <Input id="image" name="image" type="file" accept="image/*" />
              <p className="text-muted-foreground text-xs">
                This is a UI-only control; connect storage later.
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
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="ingredients">Ingredients</Label>
            <Textarea
              id="ingredients"
              name="ingredients"
              rows={3}
              placeholder="Paneer, bell peppers, yogurt, spices..."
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

