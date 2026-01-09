import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight, Package } from "lucide-react"

export default function ConfirmationPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-24 bg-background">
        <div className="text-center max-w-lg mx-auto px-4">
          {/* Success Icon */}
          <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-12 h-12 text-secondary-foreground" />
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">Order Confirmed!</h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Thank you for your order! Your playful products are on their way. Get ready to have some fun!
          </p>

          {/* Order Info Card */}
          <div className="bg-card rounded-2xl p-6 border border-border mb-8 text-left">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-bold text-foreground">
                  Order #PLY-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                </p>
                <p className="text-sm text-muted-foreground">Confirmation email sent</p>
              </div>
            </div>
            <div className="bg-muted rounded-xl p-4">
              <p className="text-sm text-muted-foreground">
                This is a demo order. No products will be shipped and no payment was processed.
              </p>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/products">
                Continue Shopping
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full bg-transparent">
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
