import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard, Product } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { X, ChevronDown } from "lucide-react";

const allProducts: Product[] = Array.from({ length: 24 }, (_, i) => ({
  id: `prod-${i}`,
  name: ["Tomates", "Arachide", "Pomme de terre", "Manioc", "Piment", "Carottes"][i % 6],
  image: [
    "https://images.unsplash.com/photo-1546470427-227c6933e884?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1585353225822-e80e94ce3b20?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1601039641847-7857b994d704?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop",
  ][i % 6],
  price: [3000, 2700, 3000, 2700, 2700, 3000][i % 6],
  seller: "La Ferme Du Soleil Levant",
  isNew: i % 5 === 0,
}));

const recentProducts: Product[] = [
  { id: "r1", name: "cageot de tomates", image: "https://images.unsplash.com/photo-1546470427-227c6933e884?w=400&h=400&fit=crop", price: 2600, seller: "La Ferme" },
  { id: "r2", name: "cageot de tomates", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=400&fit=crop", price: 2600, seller: "La Ferme" },
  { id: "r3", name: "cageot de tomates", image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=400&h=400&fit=crop", price: 2600, seller: "La Ferme" },
  { id: "r4", name: "cageot de tomates", image: "https://images.unsplash.com/photo-1546470427-227c6933e884?w=400&h=400&fit=crop", price: 2600, seller: "La Ferme" },
];

export default function Products() {
  const [priceRange, setPriceRange] = useState([2000, 12000]);
  const [showFilters, setShowFilters] = useState(true);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 bg-secondary/30">
        <div className="container px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Filters Sidebar */}
            <aside className={`lg:col-span-3 ${showFilters ? '' : 'hidden lg:block'}`}>
              <Card className="p-4 sticky top-20">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold">Tout effacer</h2>
                  <Button variant="ghost" size="icon" onClick={() => setShowFilters(false)} className="lg:hidden">
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <div className="space-y-6">
                  {/* Prix */}
                  <div>
                    <Label className="mb-3 block">Prix</Label>
                    <Select defaultValue="croissant">
                      <SelectTrigger>
                        <SelectValue placeholder="Comparer" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="croissant">Croissant</SelectItem>
                        <SelectItem value="decroissant">Décroissant</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="mt-4">
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        min={2000}
                        max={12000}
                        step={100}
                        className="mb-2"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>{priceRange[0]} XFA</span>
                        <span>{priceRange[1]} XFA</span>
                      </div>
                    </div>
                  </div>

                  {/* Distance */}
                  <div>
                    <Label className="mb-3 block">Distance</Label>
                    <Select defaultValue="proche">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="proche">Proche</SelectItem>
                        <SelectItem value="a-venir">A venir</SelectItem>
                        <SelectItem value="plus-vendus">Plus vendus</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Disponibilité */}
                  <div>
                    <Label className="mb-3 block">Disponibilité</Label>
                    <Select defaultValue="exposition">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="exposition">Exposition</SelectItem>
                        <SelectItem value="a-venir">A venir</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Fraîcheur */}
                  <div>
                    <Label className="mb-3 block">Fraîcheur</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tres-frais">Très frais</SelectItem>
                        <SelectItem value="frais">Frais</SelectItem>
                        <SelectItem value="normal">Normal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Qualité */}
                  <div>
                    <Label className="mb-3 block">Qualité</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="A" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="a">A</SelectItem>
                        <SelectItem value="b">B</SelectItem>
                        <SelectItem value="c">C</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Categories */}
                  <div>
                    <Label className="mb-3 block">Categories</Label>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="racines" />
                        <label htmlFor="racines" className="text-sm">Racines</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="tubercules" />
                        <label htmlFor="tubercules" className="text-sm">Tubercules</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="viandes" />
                        <label htmlFor="viandes" className="text-sm">Viandes</label>
                      </div>
                    </div>
                  </div>

                  {/* Localisation */}
                  <div>
                    <Label className="mb-3 block">Localisation</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yaounde">Yaoundé</SelectItem>
                        <SelectItem value="douala">Douala</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox id="compte-certifie" className="border-primary" />
                    <label htmlFor="compte-certifie" className="text-sm font-medium">
                      Compte certifié
                    </label>
                  </div>
                </div>
              </Card>
            </aside>

            {/* Products Grid */}
            <div className="lg:col-span-9">
              <div className="lg:hidden mb-4">
                <Button onClick={() => setShowFilters(!showFilters)} className="w-full">
                  Filtres
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
                {allProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-2 mb-8">
                <Button variant="ghost" size="icon">&lt;</Button>
                <Button variant="default" size="icon">1</Button>
                <Button variant="ghost" size="icon">2</Button>
                <Button variant="ghost" size="icon">3</Button>
                <span className="px-2">...</span>
                <Button variant="ghost" size="icon">10</Button>
                <Button variant="ghost" size="icon">&gt;</Button>
              </div>

              {/* Recently Added */}
              <section className="bg-white rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Ajout recent</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {recentProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
