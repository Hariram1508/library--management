export function getMongoUri() {
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGO_URI is required in server/.env (MONGODB_URI is also supported).');
  }
  return uri;
}
