import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { api, type Cat } from "@/services/api"
import * as z from "zod"

const formSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres"),
  age: z.string().refine((val) => {
    const age = Number(val)
    return !isNaN(age) && age > 0 && age < 30
  }, "Idade inválida"),
  image: z.url("URL inválida"),
})

export const Admin = () => {
  const navigate = useNavigate()
  const [cats, setCats] = useState<Cat[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [deletingCatId, setDeletingCatId] = useState<number | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      age: "",
      image: "",
    },
  })

  useEffect(() => {
    loadCats()
  }, [])

  async function loadCats() {
    try {
      setIsLoading(true)
      const data = await api.getCats()
      setCats(data)
    } catch (error) {
    } finally {
      setIsLoading(false)
    }
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      setIsSubmitting(true)
      const newCat = await api.createCat({
        name: values.name,
        age: Number(values.age),
        image: values.image,
      })
      setCats((prev) => [...prev, newCat])
      form.reset()
    } catch (error) {
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleDeleteCat(id: number) {
    try {
      setDeletingCatId(id)
      await api.deleteCat(id)
      setCats((prev) => prev.filter((cat) => cat.id !== id))
    } catch (error) {
    } finally {
      setDeletingCatId(null)
    }
  }

  function handleLogout() {
    localStorage.removeItem("token")
    navigate("/login")
  }

  if (isLoading) {
    return (
      <Dialog open>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Carregando...</DialogTitle>
            <DialogDescription>
              Aguarde enquanto carregamos os dados.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-8">
          {/* Header */}
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Painel Administrativo</h1>
            <Button variant="outline" onClick={handleLogout}>
              Sair
            </Button>
          </div>

          {/* Add New Cat Form */}
          <Card>
            <CardHeader>
              <CardTitle>Adicionar Novo Gato</CardTitle>
              <CardDescription>
                Preencha os dados do gato para adicionar à lista de adoção
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome</FormLabel>
                          <FormControl>
                            <Input placeholder="Nome do gato" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Idade</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="Idade em anos"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="image"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>URL da Imagem</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="https://exemplo.com/imagem.jpg"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full md:w-auto"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Adicionando..." : "Adicionar Gato"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Cats List */}
          <Card>
            <CardHeader>
              <CardTitle>Gatos Disponíveis para Adoção</CardTitle>
              <CardDescription>
                Gerencie a lista de gatos disponíveis para adoção
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Imagem</TableHead>
                      <TableHead>Nome</TableHead>
                      <TableHead>Idade</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cats.map((cat) => (
                      <TableRow key={cat.id}>
                        <TableCell>
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                        </TableCell>
                        <TableCell className="font-medium">{cat.name}</TableCell>
                        <TableCell>
                          {cat.age} {cat.age === 1 ? "ano" : "anos"}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="destructive"
                            size="sm"
                            disabled={deletingCatId === cat.id}
                            onClick={() => handleDeleteCat(cat.id)}
                          >
                            {deletingCatId === cat.id ? "Removendo..." : "Remover"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
