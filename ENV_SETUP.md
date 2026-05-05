# Environment Variables Setup

Create a file named `.env.local` in the `web` directory with the following content:

```
MONGODB_URI=mongodb://localhost:27017/naku_cleaning
JWT_SECRET=your-super-secret-jwt-key-change-in-production-make-it-very-long-and-random
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Production Settings

For production deployment, use:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/naku_cleaning?retryWrites=true&w=majority
JWT_SECRET=generate-a-strong-random-secret-key-minimum-32-characters
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## MongoDB Atlas Setup (Recommended for Production)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster
4. Get your connection string
5. Replace `MONGODB_URI` with your connection string

## Security Notes

- NEVER commit `.env.local` to version control
- Use different secrets for development and production
- Rotate JWT_SECRET periodically in production
- Use strong, random passwords for MongoDB
