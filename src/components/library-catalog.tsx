import { Card, CardHeader, CardTitle } from '#/components/ui/card'
import { GooeyInput } from '#/components/ui/gooey-input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/ui/tabs'
import type { LibraryItem } from '#/data/types'
import { useState } from 'react'
import { PageBreadcrumb, type BreadcrumbItem } from './page-breadcrumb'

interface LibraryCatalogProps {
  items: LibraryItem[]
  breadcrumbs: BreadcrumbItem[]
}

export function LibraryCatalog({ items, breadcrumbs }: LibraryCatalogProps) {
  const [query, setQuery] = useState('')

  const filteredItems = items
    .filter((item) =>
      item.title.toLowerCase().includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => a.title.localeCompare(b.title))

  return (
    <div className="p-8 pt-24 space-y-6">
      <Tabs defaultValue="cards" className="space-y-6">
        <div className="fixed top-0 inset-x-0 z-10 flex flex-wrap items-center justify-between gap-4 bg-background/80 backdrop-blur-md px-8 py-4 border-b border-border/40">
          <PageBreadcrumb items={breadcrumbs} />
          <div className="flex items-center gap-4">
            <GooeyInput
              value={query}
              onValueChange={setQuery}
              placeholder="Search components..."
            />
            <TabsList>
              <TabsTrigger value="cards">Cards</TabsTrigger>
              <TabsTrigger value="list">List</TabsTrigger>
            </TabsList>
          </div>
        </div>

        <TabsContent value="cards">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {filteredItems.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <Card className="group-hover:shadow-primary max-w-sm h-full justify-between">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="rounded-xl"
                    />
                  )}
                  <CardHeader>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                  </CardHeader>
                </Card>
              </a>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="list">
          <ul className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 px-2">
            {filteredItems.map((item) => (
              <li key={item.url}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </TabsContent>
      </Tabs>
    </div>
  )
}
