import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { api } from "@/services/api"
import { type FormEvent, useState } from "react"

export const Newsletter = () => {
  const [isSubscribing, setIsSubscribing] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const emailInput = form.elements.namedItem("email") as HTMLInputElement
    const email = emailInput.value

    if (!email) {
      return
    }

    try {
      setIsSubscribing(true)
      await api.subscribeNewsletter(email)
      emailInput.value = ""
    } catch (error) {
    } finally {
      setIsSubscribing(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto text-center">
      <h3 className="text-xl font-semibold mb-4">
        Inscreva-se em Nossa Newsletter
      </h3>
      <p className="text-gray-600 mb-4">
        Fique por dentro das novidades sobre gatinhos disponíveis para adoção!
      </p>
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="flex-1">
          <Label htmlFor="email" className="sr-only">
            E-mail
          </Label>
          <Input
            type="email"
            id="email"
            name="email"
            placeholder="Digite seu e-mail"
            disabled={isSubscribing}
            required
            pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
          />
        </div>
        <Button type="submit" disabled={isSubscribing}>
          {isSubscribing ? "Inscrevendo..." : "Inscrever-se"}
        </Button>
      </div>
    </form>
  )
}
