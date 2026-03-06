import { CategoryManager } from '@/components/admin/CategoryManager'
import { categories, menuItems } from '@/lib/menu-data'

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-4">
      <div>
        <div className="font-serif text-2xl font-semibold tracking-wide">
          Categories
        </div>
        <div className="text-muted-foreground text-sm">
          Organize your menu sections (scaffold UI).
        </div>
      </div>

      <CategoryManager categories={categories} items={menuItems} />
    </div>
  )
}

