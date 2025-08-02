import React from 'react';
import { Link } from 'react-router-dom';

const Nav = () => {
    return (
      
        <nav className='mt-10 flex justify-center top-60 gap-10'> 

            <a href="/">Home</a>
            <a href="/About">About</a>
            <a href="/Contact">Contact</a>

        </nav>
    );
}

export default Nav;
