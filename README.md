# Emlak Backend API

Real estate property management backend API built with Node.js, Express, and MongoDB.

## Features

- User authentication with JWT
- Property listing management (CRUD operations)
- Image uploads for properties
- User profile management
- Admin functionality
- MongoDB integration with Mongoose
- CORS support

## Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection configuration
├── models/
│   ├── User.js              # User schema and model
│   └── Listing.js           # Listing schema and model
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── listingController.js # Listing operations logic
│   └── userController.js    # User management logic
├── routes/
│   ├── auth.js              # Authentication endpoints
│   ├── listings.js          # Listing endpoints
│   └── users.js             # User endpoints
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── uploads/                 # Directory for uploaded images
├── server.js                # Main server file
├── package.json             # Project dependencies
├── .env                     # Environment variables
└── .gitignore               # Git ignore file
```

## Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root of the backend directory with:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/emlak
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   WHATSAPP_PHONE=905XXXXXXXXX
   NODE_ENV=development
   ```

4. **Ensure MongoDB is running**
   - For local development: Start MongoDB service
   - Update MONGODB_URI if using MongoDB Atlas

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh-token` - Refresh JWT token

### Listings
- `GET /api/listings` - Get all listings (public)
- `GET /api/listings/:id` - Get listing by ID (public)
- `POST /api/listings` - Create new listing (auth required)
- `PUT /api/listings/:id` - Update listing (auth required, owner only)
- `DELETE /api/listings/:id` - Delete listing (auth required, owner only)
- `POST /api/listings/:listingId/upload` - Upload images to listing (auth required)

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/profile/:id` - Get user profile (auth required)
- `PUT /api/users/profile` - Update own profile (auth required)
- `DELETE /api/users/:userId` - Delete user (admin only)
- `GET /api/users/:userId/listings` - Get user's listings (public)

## Database Schemas

### User Schema
- email (unique, lowercase)
- password (hashed with bcryptjs)
- telefon (phone number)
- ad (first name)
- soyad (last name)
- adres (address)
- şehir (city)
- ofis_adi (office name)
- rol (admin or user)
- aktif (active status)
- timestamps

### Listing Schema
- baslik (title)
- aciklama (description)
- fiyat (price)
- metrekare (square meters)
- oda_sayisi (number of rooms)
- tuvalet_sayisi (number of bathrooms)
- kategori (satilik/kiralik)
- sehir (city)
- resimler (array of image filenames)
- user_id (reference to User)
- aktif (active status)
- onaylı (approved status)
- timestamps

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Error Handling

The API returns consistent error responses in JSON format:

```json
{
  "success": false,
  "message": "Error description"
}
```

## Dependencies

- express - Web framework
- mongoose - MongoDB object modeling
- bcryptjs - Password hashing
- jsonwebtoken - JWT token generation and verification
- cors - Cross-Origin Resource Sharing
- multer - File upload handling
- dotenv - Environment variable loading
- nodemon - Development auto-reload (dev dependency)

## Development

### Required Tools
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)

### Adding New Features

1. Create model in `models/`
2. Create controller in `controllers/`
3. Create routes in `routes/`
4. Add route to `server.js`

## Security Notes

- Change JWT_SECRET in .env for production
- Use HTTPS in production
- Validate all user inputs
- Keep dependencies updated
- Never commit .env file to version control

## License

ISC
