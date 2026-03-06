import { DishForm } from '@/components/admin/DishForm'
import { categories } from '@/lib/menu-data'

export default function AddDishPage() {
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

