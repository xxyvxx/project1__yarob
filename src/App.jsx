import { useState, useEffect } from 'react' // useState для состояния, useEffect для API
import './App.css'
import NewsList from './Components/NewsList'
import Favorites from './Components/Favorites'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom' // для маршрутизации

function App() {
  // Состояние для новостей
  const [news, setNews] = useState([])
  // Состояние для загрузки
  const [loading, setLoading] = useState(true)
  // Состояние для избранных новостей (Sharing State)
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch(
          'https://newsapi.org/v2/top-headlines?country=us&apiKey=ac88a841ef074d05808cc7e565e784cf'
        )
        const data = await response.json()
        
        // Проверяем, что данные получены успешно
        if (data.status === 'ok') {
          setNews(data.articles) // Сохраняем новости в состояние
        } else {
          console.error('Ошибка API:', data.message)
        }
      } catch (error) {
        console.error('Ошибка при загрузке новостей:', error)
      } finally {
        setLoading(false) // Загрузка завершена
      }
    }

    fetchNews() // Вызываем функцию загрузки
  }, []) // Пустой массив зависимостей - загружаем один раз при запуске

  // Функция для добавления новости в избранное
  const addToFavorites = (newsItem) => {
    // Проверяем, нет ли уже этой новости в избранном
    if (!favorites.some(fav => fav.url === newsItem.url)) {
      setFavorites([...favorites, newsItem])
      alert('Добавлено в избранное!')
    } else {
      alert('Эта новость уже в избранном!')
    }
  }

  // Функция для удаления из избранного
  const removeFromFavorites = (url) => {
    const updatedFavorites = favorites.filter(news => news.url !== url)
    setFavorites(updatedFavorites)
  }

  return (
    <BrowserRouter> {/* Обёртка для маршрутизации */}
      <div>
        <h1>News App</h1>
        
        {/* Навигация между страницами */}
        <nav style={{ marginBottom: '20px' }}>
          <Link to="/" style={{ marginRight: '15px' }}>Главная</Link>
          <Link to="/favorites">Избранное ({favorites.length})</Link>
        </nav>

        {/* Маршрутизация - разные страницы */}
        <Routes>
          {/* Главная страница со всеми новостями */}
          <Route path="/" element={
            <NewsList 
              news={news} 
              loading={loading} 
              onAddToFavorites={addToFavorites}
            />
          } />
          
          {/* Страница с избранным */}
          <Route path="/favorites" element={
            <Favorites 
              favorites={favorites} 
              onRemoveFromFavorites={removeFromFavorites}
            />
          } />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App