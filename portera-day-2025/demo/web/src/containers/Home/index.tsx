import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { api, type Cat } from "@/services/api"
import { Newsletter } from "@/components/Newsletter"

const CatCardSkeleton = () => (
  <Card>
    <CardContent className="p-0">
      <Skeleton className="w-full h-48" />
      <div className="p-4">
        <Skeleton className="h-6 w-24 mb-2" />
        <Skeleton className="h-4 w-16" />
      </div>
    </CardContent>
    <CardFooter className="px-4 pb-4">
      <Skeleton className="h-10 w-full" />
    </CardFooter>
  </Card>
)

export const Home = () => {
  const [cats, setCats] = useState<Cat[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadCats()
  }, [])

  async function loadCats() {
    try {
      setIsLoading(true)
      setError(null)
      const data = await api.getCats()
      setCats(data)
    } catch (error) {
      setError("Não foi possível carregar os gatos. Por favor, tente novamente mais tarde.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Portera Cats</h1>
          <Button variant="outline" asChild>
            <Link to="/login">Entrar</Link>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Encontre Seu Amigo para Sempre</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Bem-vindo ao Portera Cats, onde cada gatinho encontra seu lar perfeito. 
            Conheça nossos adoráveis gatos que estão esperando por suas famílias para sempre.
          </p>
        </div>

        {error ? (
          <div className="text-center py-8">
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={loadCats}>Tentar Novamente</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              <>
                <CatCardSkeleton />
                <CatCardSkeleton />
                <CatCardSkeleton />
                <CatCardSkeleton />
                <CatCardSkeleton />
                <CatCardSkeleton />
              </>
            ) : cats.length > 0 ? (
              cats.map((cat) => (
                <Card key={cat.id}>
                  <CardContent className="p-0">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = "https://placekitten.com/300/200"
                      }}
                    />
                    <div className="p-4">
                      <h3 className="text-xl font-semibold">{cat.name}</h3>
                      <p className="text-gray-600">
                        {cat.age} {cat.age === 1 ? "ano" : "anos"}
                      </p>
                    </div>
                  </CardContent>
                  <CardFooter className="px-4 pb-4">
                    <Button className="w-full">Conhecer {cat.name}</Button>
                  </CardFooter>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-8">
                <p className="text-gray-500">
                  Nenhum gato disponível para adoção no momento.
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t">
        <div className="container mx-auto px-4 py-8">
          <Newsletter />
        </div>
      </footer>
    </div>
  )
}
