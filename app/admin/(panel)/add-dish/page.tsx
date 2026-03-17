import { DishForm } from '@/components/admin/DishForm'
import { getCategories } from "@/lib/database"

export default async function AddDishPage() {
  const categories = await getCategories()
  return (
    <div className="space-y-4">
      <div>
        <div className="font-serif text-2xl font-semibold tracking-wide">
          Add Dish
        </div>
        <div className="text-muted-foreground text-sm">
          Create a new menu item with full nutritional details.
        </div>
      </div>

      <DishForm categories={categories} />
    </div>
  )
}

