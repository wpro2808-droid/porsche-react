import React from 'react'

const Car = ({ img, title, text }) => {
    return (
        <section className="car">
            <div className="container car__wrap">
                <div className="car__left">
                    <h2 className="car__left-title">{title.car}</h2>
                    {text.car.map(item => (
                        <p className="car__left-desc" key={item.id}>
                            {item.paragraph}
                        </p>
                    ))}
                </div>
                <div className="car__right">
                    <img src={img.porsche} alt="" />
                </div>
            </div>
        </section>
    )
}

export default Car