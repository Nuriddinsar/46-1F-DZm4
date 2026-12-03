import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [isFollowing, setIsFollowing] = useState(false)
  const [followers, setFollowers] = useState(567)
  const [isLiked, setIsLiked] = useState(false)
  const [likes, setLikes] = useState(89)
  const [showThemeTooltip, setShowThemeTooltip] = useState(false)
  const themeTooltipTimeout = useRef(null)

  useEffect(() => {
    return () => window.clearTimeout(themeTooltipTimeout.current)
  }, [])

  const handleFollow = () => {
    const nextIsFollowing = !isFollowing
    setIsFollowing(nextIsFollowing)
    setFollowers((count) => count + (nextIsFollowing ? 1 : -1))
  }

  const handleLike = () => {
    const nextIsLiked = !isLiked
    setIsLiked(nextIsLiked)
    setLikes((count) => count + (nextIsLiked ? 1 : -1))
  }

  const handleThemeMouseEnter = () => {
    setShowThemeTooltip(false)
    themeTooltipTimeout.current = window.setTimeout(() => {
      setShowThemeTooltip(true)
      themeTooltipTimeout.current = null
    }, 500)
  }

  const handleThemeMouseLeave = () => {
    window.clearTimeout(themeTooltipTimeout.current)
    themeTooltipTimeout.current = null
    setShowThemeTooltip(false)
  }

  return (<>
    <div className="card">
      <div className="bgcBlue"></div>
      <button
        className="switch_theme"
        type="button"
        onClick={() => document.body.classList.toggle('dark-mode')}
        onMouseEnter={handleThemeMouseEnter}
        onMouseLeave={handleThemeMouseLeave}
      >
        <span className="switch-theme-icon" aria-hidden="true" />
        {showThemeTooltip && (
          <span className="theme-tooltip" role="tooltip">
            Сменить тему
          </span>
        )}
      </button>
      <div className="theme-icon">
        <div className="presence-badge"></div>
      </div>
      <h2 className="user-name">Нуриддин А.А</h2>
      <p className="user-position">Frontend Developer</p>
      <div className="profile-stats">
        <div className="profile-projects">
          <h4>42</h4>
          <p>проектов</p>
        </div>
        <div className="profile-line"></div>
        <div className="profile-followings">
          <h4>{followers}</h4>
          <p>подписчиков</p>
        </div>
        <div className="profile-line"></div>
        <div className="profile-likes">
          <h4>{likes}</h4>
          <p>лайков</p>
        </div>
      </div>
      <div className="profile-actions">
        <button
          className={`profile-action profile-action-primary${isFollowing ? ' is-following' : ''}`}
          type="button"
          onClick={handleFollow}
          aria-pressed={isFollowing}
        >
          {isFollowing ? 'Отписаться' : 'Подписаться'}
        </button>
        <button
          className={`profile-action${isLiked ? ' is-liked' : ''}`}
          type="button"
          onClick={handleLike}
          aria-label={isLiked ? 'Убрать лайк' : 'Поставить лайк'}
          aria-pressed={isLiked}
        >
          <span className="profile-action-icon profile-action-icon-like" aria-hidden="true" />
        </button>
        <a
          className="profile-action"
          href="https://github.com/Nuriddinsar?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Открыть репозитории GitHub"
        >
          <span className="profile-action-icon profile-action-icon-share" aria-hidden="true" />
        </a>
      </div>
    </div>
  </>)
}

export default App
