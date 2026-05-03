import React from 'react'

const Banner = ({ title, img }) => {
    return (
        <section className="banner" style={{ backgroundImage: `url(${img.banner})` }}>
            <div className="container banner__wrap">
                <h1 className="banner__title">{title.banner}</h1>
                <a href="#" className="banner__link">MORE</a>
            </div>
        </section>
    )
}

export default Banner