# Exercise 26 - Fake Store API Integration

## Mô tả
Bài tập này tạo một ứng dụng Angular lấy và hiển thị danh sách sản phẩm từ Fake Store API (https://fakestoreapi.com/products).

## Các thành phần

### 1. FakeProductComponent (fake-product.component.ts)
- Component chính để hiển thị danh sách sản phẩm
- Subscribe vào service để lấy dữ liệu từ API
- Xử lý lỗi nếu có

### 2. FakeProductServiceService (fake-product-service.service.ts)
- Service để gọi API https://fakestoreapi.com/products
- Sử dụng HttpClient để thực hiện HTTP GET request
- Implement retry logic (retry 3 lần nếu thất bại)
- Xử lý lỗi với catchError

### 3. Interface

#### IFakeProduct (iproduct.ts)
- Định nghĩa cấu trúc dữ liệu sản phẩm:
  - id: number
  - title: string
  - price: number
  - description: string
  - category: string
  - image: string
  - rating: IFakeProductRating

#### IFakeProductRating (irating.ts)
- Định nghĩa cấu trúc rating:
  - rate: number
  - count: number

### 4. Template (fake-product.component.html)
- Hiển thị dữ liệu sản phẩm trong bảng (table)
- Sử dụng *ngFor để lặp qua danh sách sản phẩm
- Hiển thị: ID, title, price, description, category, image, rating

### 5. Styling (fake-product.component.css)
- CSS cho bảng với border, padding
- Hover effect cho từng hàng
- Định dạng hình ảnh sản phẩm

## Proxy Configuration

File `proxy.conf.json` được cấu hình để proxy request từ `/products` đến `https://fakestoreapi.com`:

```json
{
  "/products": {
    "target": "https://fakestoreapi.com",
    "secure": true,
    "changeOrigin": true,
    "logLevel": "debug"
  }
}
```

## Cài đặt và Chạy

### 1. Copy các file vào project Angular

```bash
# Copy component files
cp fake-product.component.* src/app/fake-product/

# Copy service file
cp fake-product-service.service.ts src/app/myservice/

# Copy interface files
cp iproduct.ts src/app/myclass/
cp irating.ts src/app/myclass/

# Copy proxy configuration
cp proxy.conf.json src/
```

### 2. Cấu hình trong app.module.ts

```typescript
import { FakeProductComponent } from './fake-product/fake-product.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    // ... other components
    FakeProductComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule  // Important!
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

### 3. Cấu hình routing trong app-routing.module.ts

```typescript
import { FakeProductComponent } from './fake-product/fake-product.component';

const routes: Routes = [
  // ... other routes
  { path: 'ex26', component: FakeProductComponent },
  // ... other routes
];
```

### 4. Cập nhật angular.json

Thêm proxyConfig vào serve options:

```json
"serve": {
  "builder": "@angular-devkit/build-angular:dev-server",
  "options": {
    "buildTarget": "my-app:build",
    "proxyConfig": "src/proxy.conf.json"
  }
}
```

### 5. Chạy ứng dụng

```bash
ng serve -o
```

### 6. Truy cập

Mở trình duyệt và truy cập: `http://localhost:4200/ex26`

## Công nghệ sử dụng

- **Angular**: Framework frontend
- **HttpClient**: Gọi REST API
- **RxJS**: Reactive programming với Observable
- **TypeScript**: Ngôn ngữ lập trình
- **Fake Store API**: API miễn phí để test

## Ghi chú

- Service sử dụng proxy để tránh CORS issues
- Implement retry logic để xử lý network errors
- Interface giúp type-safety và autocomplete
- Component tự động subscribe và unsubscribe Observable

## Cấu trúc thư mục

```
Ex26/
├── fake-product.component.ts          # Component logic
├── fake-product.component.html        # Template
├── fake-product.component.css         # Styling
├── fake-product.component.spec.ts     # Unit tests
├── fake-product-service.service.ts    # HTTP Service
├── iproduct.ts                        # Product interface
├── irating.ts                         # Rating interface
├── proxy.conf.json                    # Proxy configuration
├── routing-configuration.txt          # Routing setup guide
└── README.md                          # Documentation
```

## API Endpoint

- **URL**: https://fakestoreapi.com/products
- **Method**: GET
- **Response**: Array of products
- **Format**: JSON

## Tính năng

✅ Lấy dữ liệu từ external API
✅ Hiển thị danh sách sản phẩm trong bảng
✅ Hiển thị hình ảnh sản phẩm
✅ Error handling
✅ Retry logic
✅ Proxy configuration để tránh CORS
✅ TypeScript interfaces cho type safety
✅ Responsive table design

## Troubleshooting

### Lỗi CORS
- Đảm bảo `proxy.conf.json` được cấu hình đúng
- Restart Angular dev server sau khi thay đổi proxy config

### Không hiển thị dữ liệu
- Kiểm tra Console trong DevTools
- Kiểm tra Network tab để xem request có thành công không
- Đảm bảo HttpClientModule được import trong app.module.ts

### Lỗi buildTarget
- Đảm bảo `angular.json` có cấu hình `buildTarget` đúng trong phần `serve`
