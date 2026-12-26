import { BrowserRouter, Routes, Route } from 'react-router'
import { MainPage } from '../pages/mainPage.jsx'
import { ProductsPage } from '../pages/productsPage.jsx'
import { aboutPage as AboutPage } from '../pages/aboutPage.jsx'
import { contactsPage as ContactsPage } from '../pages/contactsPage.jsx'
import { NotFoundPage } from '../pages/notFoundPage.jsx'
import { Header } from '../header/Header.jsx'
import { Footer } from '../footer/Footer.jsx'
import styles from './App.module.css'

export const App = () => {
  return (
    <BrowserRouter>
      <div className={styles.app}>
        <Header />
        <div className={styles.content}>
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
