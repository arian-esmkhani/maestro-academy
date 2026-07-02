'use client';
import { useState, useEffect } from 'react';
import { Input } from '@/app/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Slider } from '@/app/components/ui/slider';
import { Button } from '@/app/components/ui/button';
import { ProductCard } from '@/app/components/cards/product-card';
import { Search, X, Filter, Loader2 } from 'lucide-react';
import { formatPrice } from '@/app/lib/utils';
import { Badge } from '@/app/components/ui/badge';
import { useProducts } from '@/app/hooks/use-products';

const PRODUCTS_PER_PAGE = 12;
const DEFAULT_MAX_PRICE = 1000;

export function ProductFilters() {
  const { loading, error, products, totalCount, getProductsWithFilter } = useProducts();
  
  const [tempFilters, setTempFilters] = useState({
    search: '',
    type: 'ALL',
    name: 'all',
    priceRange: [0, DEFAULT_MAX_PRICE],
  });

  const [activeFilters, setActiveFilters] = useState(tempFilters);
  const [currentPage, setCurrentPage] = useState(1);

  const handleApplyFilters = () => {
    setActiveFilters(tempFilters);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    const resetFilters = {
      search: '',
      type: 'ALL',
      name: 'all',
      priceRange: [0, DEFAULT_MAX_PRICE],
    };
    setTempFilters(resetFilters);
    setActiveFilters(resetFilters);
    setCurrentPage(1);
  };

  useEffect(() => {
    getProductsWithFilter(
      activeFilters.type,
      activeFilters.name,
      activeFilters.priceRange[0],
      activeFilters.priceRange[1],
      currentPage,
      activeFilters.search
    );
  }, [activeFilters, currentPage]);

  const activeFilterCount = [
    activeFilters.search, 
    activeFilters.type, 
    activeFilters.name
  ].filter(v => v !== 'all' && v !== '' && v !== 'ALL').length + 
    (activeFilters.priceRange[0] > 0 || activeFilters.priceRange[1] < DEFAULT_MAX_PRICE ? 1 : 0);

  return (
    <div className="space-y-6">
      {/* Filters Section */}
      <div className="p-4 md:p-6 border rounded-lg bg-card shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <h3 className="text-lg font-semibold">Filters</h3>
            {activeFilterCount > 0 && (
              <Badge variant="secondary" className="ml-2">
                {activeFilterCount} active
              </Badge>
            )}
          </div>
          <Button variant="ghost" size="sm" onClick={handleResetFilters}>
            <X className="mr-2 h-4 w-4" /> Reset
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 items-end">
          <div className="space-y-2 lg:col-span-2">
            <label htmlFor="search" className="text-sm font-medium">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Search products..."
                value={tempFilters.search}
                onChange={e => setTempFilters(prev => ({ ...prev, search: e.target.value }))}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="type" className="text-sm font-medium">Type</label>
            <Select 
              value={tempFilters.type} 
              onValueChange={(value) => 
                setTempFilters(prev => ({ ...prev, type: value }))
              }
            >
              <SelectTrigger id="type">
                <SelectValue placeholder="All types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Types</SelectItem>
                <SelectItem value="INSTRUMENT">Instruments</SelectItem>
                <SelectItem value="BOOKS">Books</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className="text-sm font-medium">
              Price Range: {formatPrice(tempFilters.priceRange[0])} - {formatPrice(tempFilters.priceRange[1])}
            </label>
            <Slider
              value={tempFilters.priceRange}
              onValueChange={(value) => setTempFilters(prev => ({ ...prev, priceRange: value }))}
              min={0}
              max={DEFAULT_MAX_PRICE}
              step={50}
              className="mt-2"
            />
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <Button onClick={handleApplyFilters} disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Apply Filters
          </Button>
        </div>
      </div>

      {/* Results Section */}
      <div className="space-y-6">
        {loading && (
          <div className="flex justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {error && (
          <div className="text-center py-8 text-destructive">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {products.length} of {totalCount} products
              </p>
              
              {/* Pagination */}
              {totalCount > PRODUCTS_PER_PAGE && (
                <div className="flex items-center gap-2 text-sm">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))} 
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  <span className="font-medium min-w-20 text-center">
                    Page {currentPage} of {Math.ceil(totalCount / PRODUCTS_PER_PAGE)}
                  </span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setCurrentPage(p => Math.min(Math.ceil(totalCount / PRODUCTS_PER_PAGE), p + 1))}
                    disabled={currentPage === Math.ceil(totalCount / PRODUCTS_PER_PAGE)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </div>

            {products.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                {products.map((product, index) => (
                  <ProductCard
                    key={product.id || index}
                    product={{
                      ...product,
                      id: product.id || index,
                      type: activeFilters.type === 'ALL' ? 'instrument' : 
                           activeFilters.type === 'INSTRUMENT' ? 'instrument' : 'book',
                      category: '',
                      imageId: product.image_url || ''
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="text-lg font-semibold text-muted-foreground">No products found</p>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your search criteria or filters
                </p>
                <Button variant="outline" onClick={handleResetFilters}>
                  Clear all filters
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}