import React from 'react'

const containerStyle = {
  width: '1589.99px',
  height: '1464.37px',
  margin: '0 auto',
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  alignContent: 'flex-start',
}

const cardStyle = {
  width: '686.42px',
  height: '455px',
  display: 'flex',
  backgroundColor: '#FFFFFF',
  border: '1.24px solid #D97706',
  boxShadow: '4px 4px 15px 2px rgba(0,0,0,0.2)',
  borderRadius: '0px',
  overflow: 'hidden',
}

const leftImageBoxStyle = {
  width: '345px',
  height: '455px',
  backgroundColor: '#FCE289',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}

const leftImageStyle = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
}

const rightContentStyle = {
  width: '341.42px',
  height: '454.9px',
  padding: '20px 30px',
  display: 'flex',
  flexDirection: 'column',
  gap: '18.63px',
}

const headingStyle = {
  color: '#111827',
  fontWeight: 700,
  fontSize: '18px',
}

const ratingRowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  color: '#F59E0B',
}

const ratingTextStyle = { color: '#6B7280', fontSize: '12px' }

const descriptionStyle = {
  color: '#4B5563',
  fontSize: '14px',
  lineHeight: 1.4,
}

const priceRowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  color: '#111827',
  fontWeight: 600,
}

const priceStrikeStyle = { textDecoration: 'line-through', color: '#9CA3AF', fontWeight: 400 }

const buttonsRowStyle = {
  display: 'flex',
  gap: '10px',
}

const buttonBase = {
  height: '44px',
  borderRadius: '6px',
  padding: '0 16px',
  fontWeight: 600,
  cursor: 'pointer',
}

const buttonOutline = {
  ...buttonBase,
  backgroundColor: '#FFFFFF',
  color: '#703102',
  border: '1px solid #703102',
}

const buttonSolid = {
  ...buttonBase,
  backgroundColor: '#703102',
  color: '#FFFFFF',
  border: '1px solid #703102',
}

function ProductCard({ imageSrc }) {
  return (
    <section style={cardStyle}>
      <div style={leftImageBoxStyle}>
        <img src={imageSrc} alt="Mustard Oil" aria-label="Mustard Oil" style={leftImageStyle} />
      </div>
      <div style={rightContentStyle}>
        <h3 style={headingStyle}>Mustard Oil</h3>
        <div style={ratingRowStyle}>
          <span>★★★★★</span>
          <span style={ratingTextStyle}>(4.0)</span>
        </div>
        <p style={descriptionStyle}>
          Pure cold-pressed mustard oil with natural pungency and authentic taste.
        </p>
        <div style={priceRowStyle}>
          <span>₹120</span>
          <span style={priceStrikeStyle}>₹140</span>
          <span style={{ color: '#16A34A', fontSize: '12px', fontWeight: 700 }}>44% OFF</span>
        </div>
        <div style={buttonsRowStyle}>
          <button type="button" style={buttonOutline} aria-label="Add to Cart">Add to Cart</button>
          <button type="button" style={buttonSolid} aria-label="Buy Now">Buy Now</button>
        </div>
      </div>
    </section>
  )
}

export default function ProductGrid() {
  const productImages = new Array(5).fill('/f9d3a955ac60e452f228242d8e0328674565b4ed.png')

  return (
    <div style={containerStyle}>
      {productImages.map((src, index) => (
        <ProductCard key={index} imageSrc={src} />
      ))}
    </div>
  )
}


