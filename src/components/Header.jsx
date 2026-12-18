import { BookOpen } from 'lucide-react'

export default function Header() {
  return (
    <div className="flex items-center gap-2">
      <BookOpen className="w-8 h-8 text-primary-700 dark:text-primary-400" />
      <h1 className="text-2xl font-bold text-primary-900 dark:text-primary-100">
        SubhFavoLines
      </h1>
    </div>
  )
}
