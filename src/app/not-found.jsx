import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB] px-4">
            <div className="text-center space-y-4">
                {/* Illustration */}
                <div className="text-8xl">📚</div>

                {/* 404 Text */}
                <h1 className="text-7xl font-extrabold text-indigo-600">404</h1>

                {/* Title */}
                <h2 className="text-2xl font-semibold text-gray-800">
                    Oops! Page Not Found
                </h2>

                {/* Description */}
                <p className="text-gray-500 max-w-md mx-auto">
                    The page you are looking for doesn’t exist or has been moved.
                </p>

                {/* Button */}
                <Link
                    href="/"
                    className=" btn btn-primary font-medium"
                >
                    Go Back Home
                </Link>
                
            </div>
        </div>
    );
};

export default NotFound;

