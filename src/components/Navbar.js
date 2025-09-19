import './Navbar.css'
import React from 'react'
import PropTypes from 'prop-types'

export default function Navbar(props) {
    return (
        <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
            <div className="container-fluid">


                {/* Collapsible section */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    {/* Nav links aligned left */}
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <a className={'nav-link text-${props.mode === "light" ? "black" : "white"}'} href="#">{props.home}</a>
                        </li>
                        <li className="nav-item">
                            <a className={'nav-link text-${props.mode === "light" ? "black" : "white"}'} href="#">{props.abouttext}</a>
                        </li>
                        <li className="nav-item">
                            <a className={'nav-link text-${props.mode === "light" ? "black" : "white"}'} href="#">Contact Us</a>
                        </li>

                    </ul>


                    {/* Search aligned right */}
                    <form className="d-flex" role="search">
                        <input
                            className="form-control me-2"
                            type="search"
                            placeholder="Search"
                            aria-label="Search"
                        />
                        <button className="btn btn-success " type="submit">Search</button>
                    </form>
                    <div className={`form-check form-switch d-flex mx-3 text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                        <input class="form-check-input" type="checkbox" role="switch" onClick={props.toggleMode} id="switchCheckDefault" />
                        <label class="form-check-label" for="switchCheckDefault">Dark Mode</label>

                    </div>
                </div>
            </div>
        </nav>
    )
}

Navbar.propTypes = {
    abouttext: PropTypes.string,
    home: PropTypes.string
}

Navbar.defaultProps = {
    abouttext: "About",
    home: "Home"
}
