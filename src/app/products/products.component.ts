import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  products: any[] = [];
  loading: boolean = false;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(): void {
    this.loading = true;
    this.productService.getAllProducts().subscribe({
      next: resp => {
        this.products = resp;
        this.loading = false;
      },
      error: err => {
        console.error('Error loading products:', err);
        this.loading = false;
      }
    });
  }

  getSelectedCount(): number {
    return this.products.filter(p => p.selected).length;
  }

  getQuantityClass(quantity: number): string {
    if (quantity > 20) return 'badge-success-soft';
    if (quantity > 10) return 'badge-warning-soft';
    return 'badge-danger-soft';
  }
  toggleSelected(product: any): void {
    product.selected = !product.selected;
    this.productService.updateProduct(product).subscribe({
      next: () => {
        console.log('Product updated successfully');
      },
      error: (err: any) => {  // Add type here
        console.error('Error updating product:', err);
        product.selected = !product.selected;
      }
    });
  }

  handleDelete(product: any): void {
    const confirmed = confirm(`🗑️ Delete "${product.name}"?\n\nThis action cannot be undone.`);

    if (confirmed) {
      this.productService.deleteProduct(product).subscribe({
        next: () => {
          console.log('Product deleted successfully');
          this.getAllProducts();
        },
        error: (err: any) => {  // Add type here
          console.error('Error deleting product:', err);
          alert('❌ Failed to delete product. Please try again.');
        }
      });
    }
  }
}
