import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http : HttpClient) { }

  getAllProducts(): Observable<any>{
    return this.http.get("http://localhost:8083/products");
  }
  deleteProduct(product: any): Observable<any> {
    // Utilisez DELETE au lieu de GET et corrigez l'URL avec un slash
    return this.http.delete(`http://localhost:8083/products/${product.id}`);
  }
  // In your product.service.ts file, add this method:

  updateProduct(product: any): Observable<any> {
    return this.http.put(`http://localhost:8083/products/${product.id}`, product);
  }

}
