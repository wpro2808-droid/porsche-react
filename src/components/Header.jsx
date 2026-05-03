
import React from 'react'

const Header = ({ list, img }) => {
    return (
        <header className="header">
            <div className="container">
                <nav className="header__nav">
                    <a href="#" className="header__nav-logo">
                        <img src={img.logo} alt="" />
                    </a>
                    <ul className="header__nav-list">
                        {list.map(item => (
                            <li className="header_nav-list_item" key={item.id}>
                                <a href={item.url} className="header_nav-list_item-link" > {item.name}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header