import React from 'react'
 
const Gallery = ({ img, title }) => {
    return (
        <section className="gallery">
            <div className="container">
                <h2 className="gallery__title">{title.gallery}</h2>
                <div className="gallery__wrap">
                    {img.gallery.map((item, i) => (
                        <div key={i} className={i === 2 ? "gallery_Bigimg" : "gallery__img"}>
                            <img src={item} alt="" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Gallery