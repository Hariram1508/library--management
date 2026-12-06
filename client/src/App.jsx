import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import MyBooksPage from './pages/MyBooksPage';
import AdminPage from './pages/AdminPage';

export default function App(){
 return <Layout><Routes>
  <Route path="/" element={<HomePage/>}/>
  <Route path="/login" element={<AuthPage mode="login"/>}/>
  <Route path="/register" element={<AuthPage mode="register"/>}/>
  <Route path="/my-books" element={<ProtectedRoute><MyBooksPage/></ProtectedRoute>}/>
  <Route path="/admin" element={<ProtectedRoute admin><AdminPage/></ProtectedRoute>}/>
  <Route path="*" element={<div className="py-20 text-center"><h1 className="font-display text-3xl text-forest">Page not found</h1><a href="/" className="mt-4 inline-block text-leaf underline">Back to library</a></div>}/>
 </Routes></Layout>;
}
