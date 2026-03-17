import { DishForm } from "@/components/admin/DishForm"
import { getCategories, getDishById } from "@/lib/database"

export default async function EditDishPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const [categories, dish] = await Promise.all([getCategories(), getDishById(id)])

  if (!dish) {
    return (
      <div className="space-y-2">
        <div className="font-serif text-2xl font-semibold tracking-wide">
          Edit Dish
        </div>
        <div className="text-muted-foreground text-sm">
          Dish not found.
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="font-serif text-2xl font-semibold tracking-wide">
          Edit Dish
        </div>
        <div className="text-muted-foreground text-sm">
          Update dish details and save.
        </div>
      </div>

      <DishForm
        mode="edit"
        dishId={id}
        categories={categories}
        initialDish={dish}
      />
    </div>
  )
}

