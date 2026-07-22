# HW 66.1: MongoDB CRUD Operations in Express

Express сервер на Node.js з MongoDB Atlas. Проект розширює попередню інтеграцію MongoDB і додає операції створення, читання, оновлення, заміни та видалення документів.

## Технології

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- npm

## Встановлення

```bash
npm install
```

## Налаштування MongoDB Atlas

Створіть файл `.env` у корені проекту.

Додайте змінну:

```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/hw65?retryWrites=true&w=majority
```

`.env` не додається в GitHub, тому що він вказаний у `.gitignore`.

## Запуск

```bash
npm start
```

Сервер запускається на порту `3000`.

## Колекція MongoDB

База даних:

```text
hw65
```

Колекція:

```text
products
```

Схема продукту:

```json
{
  "name": "Laptop",
  "description": "Powerful laptop for study and work",
  "price": 1200
}
```

## Маршрути MongoDB

Усі маршрути підключені через:

```js
app.use("/mongo", mongoRoutes);
```

### GET /mongo/products

Читає продукти з MongoDB за допомогою `find` та projection.

У контролері використовується:

```js
Product.find({}, { name: 1, description: 1, price: 1 })
```

Відображає HTML-сторінку з продуктами.

```bash
curl http://localhost:3000/mongo/products
```

### GET /mongo/products/json

Повертає продукти у форматі JSON. Зручно для отримання `_id`.

```bash
curl http://localhost:3000/mongo/products/json
```

Очікувана відповідь:

```json
[
  {
    "_id": "PRODUCT_ID",
    "name": "Laptop",
    "description": "Powerful laptop for study and work",
    "price": 1200
  }
]
```

### POST /mongo/products

Додає один документ у MongoDB.

Реалізує створення одного документа через Mongoose `create`, що відповідає операції `insertOne`.

```bash
curl -X POST http://localhost:3000/mongo/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Tablet","description":"Portable tablet","price":500}'
```

Очікувана відповідь:

```json
{
  "message": "Product inserted successfully"
}
```

### POST /mongo/products/bulk

Додає багато документів у MongoDB.

У контролері використовується:

```js
Product.insertMany(...)
```

```bash
curl -X POST http://localhost:3000/mongo/products/bulk \
  -H "Content-Type: application/json" \
  -d '{"products":[{"name":"Keyboard","description":"Mechanical keyboard","price":100},{"name":"Mouse","description":"Wireless mouse","price":50}]}'
```

Очікувана відповідь:

```json
{
  "message": "Products inserted successfully"
}
```

### PATCH /mongo/products/:id

Оновлює один документ за `_id`.

У контролері використовується:

```js
Product.updateOne(...)
```

```bash
curl -X PATCH http://localhost:3000/mongo/products/PRODUCT_ID \
  -H "Content-Type: application/json" \
  -d '{"price":550}'
```

Очікувана відповідь:

```json
{
  "message": "Product updated successfully"
}
```

### PATCH /mongo/products

Оновлює багато документів за умовою.

У контролері використовується:

```js
Product.updateMany(...)
```

Приклад оновлює опис для продуктів з ціною менше або дорівнює `100`.

```bash
curl -X PATCH http://localhost:3000/mongo/products \
  -H "Content-Type: application/json" \
  -d '{"maxPrice":100,"newDescription":"Updated description for cheap products"}'
```

Очікувана відповідь:

```json
{
  "message": "Products updated successfully"
}
```

### PUT /mongo/products/:id

Повністю замінює один документ за `_id`.

У контролері використовується:

```js
Product.replaceOne(...)
```

```bash
curl -X PUT http://localhost:3000/mongo/products/PRODUCT_ID \
  -H "Content-Type: application/json" \
  -d '{"name":"New Product","description":"Replaced product","price":999}'
```

Очікувана відповідь:

```json
{
  "message": "Product replaced successfully"
}
```

### DELETE /mongo/products/:id

Видаляє один документ за `_id`.

У контролері використовується:

```js
Product.deleteOne(...)
```

```bash
curl -X DELETE http://localhost:3000/mongo/products/PRODUCT_ID
```

Очікувана відповідь:

```json
{
  "message": "Product deleted successfully"
}
```

### DELETE /mongo/products

Видаляє багато документів за умовою.

У контролері використовується:

```js
Product.deleteMany(...)
```

Приклад видаляє продукти з ціною менше або дорівнює `50`.

```bash
curl -X DELETE http://localhost:3000/mongo/products \
  -H "Content-Type: application/json" \
  -d '{"maxPrice":50}'
```

Очікувана відповідь:

```json
{
  "message": "Products deleted successfully"
}
```

## Файли реалізації

```text
controllers/mongoController.js
routes/mongoRoutes.js
models/productModel.js
views/products/products.ejs
config/database.js
```

## Архітектура

- `config/database.js` підключає MongoDB Atlas.
- `models/productModel.js` описує модель Product.
- `controllers/mongoController.js` містить логіку CRUD-операцій.
- `routes/mongoRoutes.js` описує MongoDB маршрути.
- `views/products/products.ejs` відображає продукти на HTML-сторінці.
- `app.js` підключає маршрути через `/mongo`.