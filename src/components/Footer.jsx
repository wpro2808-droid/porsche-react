import React from 'react'

const Footer = ({ footer, title, input }) => {
    return (
        <footer className="footer">
            <div className="container">
                <nav className="footer__nav">
                    <form className="footer__form">
                        {input.map(item => (
                            <input
                                type="text"
                                className="footer__form-input"
                                key={item.id}
                                placeholder={item.placeholder}
                            />
                        ))}
                        <button className="footer__form-btn">SUBMIT</button>
                    </form>
                    <div className="footer__nav-lists">
                        <ul className="footer__list">
                            <h3 className="footer__list-title">{title.footer[0]}</h3>
                            <li className="footer__list-item">
                                <a href="tel: +998988889898" className="footer__list-item_link"
                                >+998 98 888 98 98</a
                                >
                            </li>
                            <li className="footer__list-item">
                                <a href="mailto:porshe@gmail.com" className="footer__list-item_link"
                                >porshe@gmail.com</a
                                >
                            </li>
                            <li className="footer__list-item">zipcode 32323232</li>
                        </ul>
                        <ul className="footer__list">
                            <h3 className="footer__list-title">{title.footer[1]}</h3>
                            {footer.map(item => (
                                <li className="footer__list-item" key={item.id}>
                                    <a href={item.url} className="footer__list-item_link">{item.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </nav>
            </div>
        </footer>
    )
}

export default Footer