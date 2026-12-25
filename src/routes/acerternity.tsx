import { Card, CardHeader, CardTitle } from '#/components/ui/card'
import { GooeyInput } from '#/components/ui/gooey-input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/ui/tabs'
import { aceternityComponents } from '#/data/aceternity-components'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/acerternity')({
  component: Aceternity,
})

function Aceternity() {
  const [query, setQuery] = useState('')

  const filteredComponents = aceternityComponents
    .filter((component) =>
      component.title.toLowerCase().includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => a.title.localeCompare(b.title))

  return (
    <div className="p-8 pt-20 space-y-6">
      <Tabs defaultValue="cards" className="space-y-6">
        <div className='fixed top-0 inset-x-0 z-10 flex justify-between items-center gap-4 bg-background/10 backdrop-blur-md py-3'>
          <div className="max-w-4xl w-full mx-auto flex justify-between items-center gap-4">
          <TabsList>
            <TabsTrigger value="cards">Cards</TabsTrigger>
            <TabsTrigger value="list">List</TabsTrigger>
          </TabsList>
          <GooeyInput
            value={query}
            onValueChange={setQuery}
            placeholder="Search components..."
          />
        </div>
        </div>

        <TabsContent value="cards">
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredComponents.map((component) => (
              <a
                key={component.url}
                href={component.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <Card className="group-hover:shadow-primary h-full justify-between">
                  {component.image && (
                    <img
                      src={component.image}
                      alt={component.title}
                      className=""
                    />
                  )}
                  <CardHeader>
                    <CardTitle>{component.title}</CardTitle>
                  </CardHeader>
                </Card>
              </a>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="list">
          <ul className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 px-2">
            {filteredComponents.map((component) => (
              <li key={component.url}>
                <a
                  href={component.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {component.title}
                </a>
              </li>
            ))}
          </ul>
        </TabsContent>
      </Tabs>
    </div>
  )
}
