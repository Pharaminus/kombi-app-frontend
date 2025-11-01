import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface FilterState {
  categories: string[];
  priceRange: [number, number];
  rating: number | null;
  inStock: boolean;
}

interface ProductFiltersProps {
  onFilterChange: (filters: FilterState) => void;
  categories?: Array<{ id: string; name: string }>;
}

export function ProductFilters({ onFilterChange, categories = [] }: ProductFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 1000],
    rating: null,
    inStock: false,
  });

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, categoryId]
      : filters.categories.filter((id) => id !== categoryId);
    
    const newFilters = { ...filters, categories: newCategories };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceChange = (value: number[]) => {
    const newFilters = { ...filters, priceRange: [value[0], value[1]] as [number, number] };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleResetFilters = () => {
    const resetFilters: FilterState = {
      categories: [],
      priceRange: [0, 1000],
      rating: null,
      inStock: false,
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const hasActiveFilters = 
    filters.categories.length > 0 || 
    filters.rating !== null || 
    filters.inStock ||
    (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 1000);

  return (
    <div className="w-full space-y-4" data-testid="product-filters">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filtres</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleResetFilters}
            data-testid="button-reset-filters"
          >
            <X className="h-4 w-4 mr-1" />
            Réinitialiser
          </Button>
        )}
      </div>

      <Accordion type="multiple" defaultValue={["categories", "price", "rating"]} className="w-full">
        {categories.length > 0 && (
          <AccordionItem value="categories">
            <AccordionTrigger>Catégories</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3">
                {categories.map((category) => (
                  <div key={category.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`category-${category.id}`}
                      checked={filters.categories.includes(category.id)}
                      onCheckedChange={(checked) =>
                        handleCategoryChange(category.id, checked as boolean)
                      }
                      data-testid={`checkbox-category-${category.id}`}
                    />
                    <Label
                      htmlFor={`category-${category.id}`}
                      className="text-sm font-normal cursor-pointer"
                    >
                      {category.name}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        <AccordionItem value="price">
          <AccordionTrigger>Prix</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <Slider
                min={0}
                max={1000}
                step={10}
                value={filters.priceRange}
                onValueChange={handlePriceChange}
                className="w-full"
                data-testid="slider-price"
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{filters.priceRange[0]} €</span>
                <span>{filters.priceRange[1]} €</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="rating">
          <AccordionTrigger>Note minimale</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div
                  key={rating}
                  className={`flex items-center space-x-2 p-2 rounded cursor-pointer hover:bg-accent ${
                    filters.rating === rating ? "bg-accent" : ""
                  }`}
                  onClick={() => {
                    const newFilters = { ...filters, rating: filters.rating === rating ? null : rating };
                    setFilters(newFilters);
                    onFilterChange(newFilters);
                  }}
                  data-testid={`filter-rating-${rating}`}
                >
                  <div className="flex items-center">
                    {"★".repeat(rating)}
                    {"☆".repeat(5 - rating)}
                  </div>
                  <span className="text-sm">et plus</span>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="availability">
          <AccordionTrigger>Disponibilité</AccordionTrigger>
          <AccordionContent>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="in-stock"
                checked={filters.inStock}
                onCheckedChange={(checked) => {
                  const newFilters = { ...filters, inStock: checked as boolean };
                  setFilters(newFilters);
                  onFilterChange(newFilters);
                }}
                data-testid="checkbox-in-stock"
              />
              <Label htmlFor="in-stock" className="text-sm font-normal cursor-pointer">
                En stock uniquement
              </Label>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
