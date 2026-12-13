

import { useState } from 'react'
import './Cart.css'

export default function Cart({ product }) {
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(false)

  return (
    <article className="product-card">
      <img
        className="product-card__image"
        src={product.thumbnail}
        alt={product.title}
      />
      <div className="product-card__content">
        <h3 className="product-card__title">{product.title}</h3>
        <div className="product-card__description-wrap">
          <p className={`product-card__description${isDescriptionOpen ? ' product-card__description--open' : ''}`}>
            {product.description}
          </p>
          <button
            className="product-card__description-button"
            type="button"
            onClick={() => setIsDescriptionOpen((isOpen) => !isOpen)}
          >
            {isDescriptionOpen ? 'Свернуть' : 'Ещё'}
          </button>
        </div>
        {!isDescriptionOpen && (
          <>
            <div className="product-card__price">
              <strong>{product.price}$</strong>
              <em>-{product.discountPercentage}%</em>
            </div>
            <div className="product-card__meta-row">
              <p className="product-card__meta">Category: {product.category}</p>
              <p className="product-card__meta product-card__meta--nowrap">Rating: {product.rating}</p>
            </div>
            <div className="product-card__meta-row">
              <p className="product-card__meta">Brand: {product.brand}</p>
              <p className="product-card__meta product-card__meta--nowrap">Stock: {product.stock}</p>
            </div>
          </>
        )}
      </div>
    </article>
  )
}
