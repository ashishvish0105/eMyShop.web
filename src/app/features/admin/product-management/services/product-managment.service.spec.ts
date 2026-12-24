import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ProductManagmentService } from './product-managment.service';
import { IProductWrite } from '../../../../interface/admin/product-management/IProduct.model';
import { environment } from '../../../../environments/environment';

describe('ProductManagmentService', () => {
  let service: ProductManagmentService;
  let http: HttpTestingController;

  const product: IProductWrite = {
    productName: 'Test product',
    description: 'Test product description',
    categoryId: 1,
    typeId: 1,
    basePrice: 10,
    compareAtPrice: 12,
    costPerItem: 5,
    status: 1,
    brand: 'Test',
    tags: ['test'],
    sku: 'TEST-001',
    barcode: '123456',
    availableQuantity: 5
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(ProductManagmentService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('creates a product when no product ID is provided', () => {
    service.save(null, product).subscribe();

    const request = http.expectOne(`${environment.BaseUrl}Products`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(product);
    request.flush({ isSuccess: true, payload: { productId: 1, ...product } });
  });

  it('updates a product when a product ID is provided', () => {
    service.save(7, product).subscribe();

    const request = http.expectOne(`${environment.BaseUrl}Products/7`);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual(product);
    request.flush({ isSuccess: true, payload: { productId: 7, ...product } });
  });
});
