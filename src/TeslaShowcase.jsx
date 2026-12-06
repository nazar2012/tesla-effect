import React, { useState, useRef } from 'react';
import './TeslaShowcase.css';
import greyCar from './img/grey.png';
import redCar from './img/red.png';
import blueCar from './img/blue.png';

// Сюда потом просто подставишь пути к своим PNG-рендерам без фона (например: '/images/tesla-grey.png')
const CAR_VARIANTS = [
    {
        id: 'stealth-grey',
        model: 'MODEL S',
        colorName: 'STEALTH GREY',
        dotColor: '#6b7280',
        bgRadial: 'radial-gradient(circle at 50% 42%, #3a3d42 0%, #141517 65%, #09090b 100%)',
        podiumColor: 'rgba(255, 255, 255, 0.08)',
        carTint: '#4b5563',
        image: greyCar, // <-- ВСТАВИТЬ ПУТЬ К PNG: '/assets/model-s-grey.png'
        specs: [
            { value: '348 mi', label: 'Range (EPA est.)' },
            { value: '1.99 s', label: '0-60 mph*' },
            { value: '200 mph', label: 'Top Speed†' },
            { value: '1,020 hp', label: 'Peak Power' },
        ],
    },
    {
        id: 'ultra-red',
        model: 'MODEL S',
        colorName: 'ULTRA RED',
        dotColor: '#dc2626',
        bgRadial: 'radial-gradient(circle at 50% 42%, #b91c1c 0%, #680d0d 65%, #380505 100%)',
        podiumColor: 'rgba(255, 255, 255, 0.14)',
        carTint: '#dc2626',
        image: redCar, // <-- ВСТАВИТЬ ПУТЬ К PNG: '/assets/model-s-red.png'
        specs: [
            { value: '348 mi', label: 'Range (EPA est.)' },
            { value: '1.99 s', label: '0-60 mph*' },
            { value: '200 mph', label: 'Top Speed†' },
            { value: '1,020 hp', label: 'Peak Power' },
        ],
    },
    {
        id: 'deep-blue',
        model: 'MODEL S',
        colorName: 'DEEP BLUE METALLIC',
        dotColor: '#2563eb',
        bgRadial: 'radial-gradient(circle at 50% 42%, #2b4c8c 0%, #13254b 65%, #091226 100%)',
        podiumColor: 'rgba(255, 255, 255, 0.12)',
        carTint: '#1d4ed8',
        image: blueCar, // <-- ВСТАВИТЬ ПУТЬ К PNG: '/assets/model-s-blue.png'
        specs: [
            { value: '348 mi', label: 'Range (EPA est.)' },
            { value: '1.99 s', label: '0-60 mph*' },
            { value: '200 mph', label: 'Top Speed†' },
            { value: '1,020 hp', label: 'Peak Power' },
        ],
    },
];

// Временный векторный силуэт, пока не подставишь свои PNG
const CarPlaceholder = ({ color }) => (
    <svg viewBox="0 0 900 320" className="car-placeholder-svg" aria-hidden="true">
        <defs>
            <linearGradient id={`bodyGrad-${color}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                <stop offset="40%" stopColor={color} stopOpacity="1" />
                <stop offset="100%" stopColor="#090d16" stopOpacity="0.95" />
            </linearGradient>
        </defs>
        {/* Тень под кузовом */}
        <ellipse cx="450" cy="278" rx="390" ry="22" fill="rgba(0,0,0,0.65)" />
        {/* Кузов седана */}
        <path
            d="M95,215 C90,185 125,160 205,148 L325,92 C385,72 525,72 605,98 L735,145 C795,155 825,178 825,215 L810,238 L105,238 Z"
            fill={`url(#bodyGrad-${color})`}
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="2"
        />
        {/* Остекление */}
        <path
            d="M332,99 C390,82 515,82 590,104 L695,144 L245,146 Z"
            fill="#0d1117"
            opacity="0.88"
        />
        {/* Фара */}
        <path d="M122,182 L175,176 L165,188 L118,190 Z" fill="#ffffff" opacity="0.9" />
        {/* Колёса */}
        <circle cx="235" cy="235" r="46" fill="#111318" stroke="#374151" strokeWidth="6" />
        <circle cx="235" cy="235" r="24" fill="#1f2937" />
        <circle cx="675" cy="235" r="46" fill="#111318" stroke="#374151" strokeWidth="6" />
        <circle cx="675" cy="235" r="24" fill="#1f2937" />
    </svg>
);

export default function TeslaShowcase() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [dragOffset, setDragOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [orderModalOpen, setOrderModalOpen] = useState(false);

    const startXRef = useRef(0);
    const current = CAR_VARIANTS[activeIndex];

    const handlePointerDown = (e) => {
        // Не перехватываем драг при клике по кнопкам
        if (e.target.closest('button') || e.target.closest('a')) return;
        setIsDragging(true);
        startXRef.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e) => {
        if (!isDragging) return;
        const deltaX = e.clientX - startXRef.current;
        // Лёгкое сопротивление на краях
        const isAtEdge =
            (activeIndex === 0 && deltaX > 0) ||
            (activeIndex === CAR_VARIANTS.length - 1 && deltaX < 0);
        setDragOffset(isAtEdge ? deltaX * 0.35 : deltaX);
    };

    const handlePointerUp = () => {
        if (!isDragging) return;
        setIsDragging(false);

        const threshold = 80; // Порог свайпа в пикселях
        if (dragOffset < -threshold && activeIndex < CAR_VARIANTS.length - 1) {
            setActiveIndex((prev) => prev + 1);
        } else if (dragOffset > threshold && activeIndex > 0) {
            setActiveIndex((prev) => prev - 1);
        }
        setDragOffset(0);
    };

    return (
        <section
            className="tesla-showcase"
            style={{ background: current.bgRadial }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
        >
            {/* Геометрический подиум на полу */}
            <div
                className="showcase-podium"
                style={{
                    '--podium-bg': current.podiumColor,
                    transform: `translateX(${dragOffset * 0.15}px)`,
                    transition: isDragging ? 'none' : 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
            />

            {/* Верхняя навигация */}
            <header className="showcase-header">
                <div className="tesla-logo">T E S L A</div>

                <nav className="showcase-nav">
                    <a href="#about">ABOUT</a>
                    <span className="nav-dot">•</span>
                    <a href="#collections">COLLECTIONS</a>
                    <span className="nav-dot">•</span>
                    <a href="#shop">SHOP</a>
                    <span className="nav-dot">•</span>
                    <a href="#contact">CONTACT</a>
                </nav>

                <div className="header-actions">
                    <button type="button" aria-label="Search" className="icon-btn">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <circle cx="11" cy="11" r="7" />
                            <path d="M20 20l-3.5-3.5" />
                        </svg>
                    </button>
                    <button type="button" aria-label="Favorites" className="icon-btn">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21s-7-4.5-9-9a5.5 5.5 0 0 1 9-6 5.5 5.5 0 0 1 9 6c-2 4.5-9 9-9 9z" />
                        </svg>
                    </button>
                    <button type="button" aria-label="Bag" className="icon-btn">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M6 7h12l1 13H5L6 7z" />
                            <path d="M9 7V5a3 3 0 0 1 6 0v2" />
                        </svg>
                    </button>
                </div>
            </header>

            {/* Центральная сцена: гигантский текст + автомобиль */}
            <div className="showcase-stage">
                <h1
                    className="bg-model-title"
                    style={{
                        transform: `translate3d(${dragOffset * 0.25}px, 0, 0)`,
                        transition: isDragging ? 'none' : 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                >
                    {current.model}
                </h1>

                <div
                    className="car-wrapper"
                    style={{
                        transform: `translate3d(${dragOffset * 0.85}px, 0, 0) rotate(${dragOffset * 0.008}deg)`,
                        transition: isDragging ? 'none' : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                >
                    {current.image ? (
                        <img
                            src={current.image}
                            alt={`${current.model} ${current.colorName}`}
                            className="car-image"
                            draggable="false"
                        />
                    ) : (
                        <CarPlaceholder color={current.carTint} />
                    )}
                </div>

                {/* Боковой переключатель цветов (3 точки справа) */}
                <div className="color-dots" role="tablist" aria-label="Car colors">
                    {CAR_VARIANTS.map((item, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                aria-label={item.colorName}
                                className={`color-dot-btn ${isActive ? 'active' : ''}`}
                                onClick={() => setActiveIndex(idx)}
                            >
                                <span
                                    className="color-dot-inner"
                                    style={{ backgroundColor: item.dotColor }}
                                />
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Нижняя панель характеристик и кнопка ORDER NOW */}
            <footer className="showcase-footer">
                <div className="specs-group">
                    {current.specs.slice(0, 2).map((spec) => (
                        <div key={spec.label} className="spec-card">
                            <div className="spec-value">{spec.value}</div>
                            <div className="spec-label">{spec.label}</div>
                        </div>
                    ))}
                </div>

                <div className="center-cta">
                    <div key={current.colorName} className="color-title">
                        {current.colorName}
                    </div>
                    <button
                        type="button"
                        className="order-btn"
                        onClick={() => setOrderModalOpen(true)}
                    >
                        ORDER NOW
                    </button>
                </div>

                <div className="specs-group">
                    {current.specs.slice(2, 4).map((spec) => (
                        <div key={spec.label} className="spec-card">
                            <div className="spec-value">{spec.value}</div>
                            <div className="spec-label">{spec.label}</div>
                        </div>
                    ))}
                </div>
            </footer>

            {/* Простое модальное окно заказа при клике на ORDER NOW */}
            {orderModalOpen && (
                <div className="order-modal-backdrop" onClick={() => setOrderModalOpen(false)}>
                    <div className="order-modal" onClick={(e) => e.stopPropagation()}>
                        <h3>{current.model} PLAID</h3>
                        <p>Selected Paint: <strong>{current.colorName}</strong></p>
                        <button type="button" className="order-btn" onClick={() => setOrderModalOpen(false)}>
                            CONFIRM CONFIGURATION
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}