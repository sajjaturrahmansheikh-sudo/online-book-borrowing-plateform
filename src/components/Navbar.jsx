import Link from 'next/link';
import React from 'react';
import { IoIosBook } from 'react-icons/io';

const Navbar = () => {
    return (
        <div className="bg-base-100 shadow-sm">
            <div className='container mx-auto'>
                <div className="navbar justify-between items-center ">
                    <div className="">
                        <button className="text-2xl text-primary flex items-center justify-center font-bold gap-3"><IoIosBook /> Mango</button>
                    </div>


                    <div>
                        <ul className='flex justify-center items-center gap-3'>
                            <li><Link href={'/'}>Home</Link></li>
                            <li><Link href={'/all-books'}>All Books</Link></li>
                            <li><Link href={'/my-profile'}>My Profile</Link></li>
                        </ul>
                    </div>



                    <div className="">
                        
                        <button className='btn btn-primary'>LogIn</button>
                        
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Navbar;