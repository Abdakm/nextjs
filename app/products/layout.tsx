import React from "react";

export default function CustomerLayout({ children } : { children: React.ReactNode }){
    return(
        <html lang="en" className="bg-white text-black">
            <body
                className={`p-4 bg-white text-black antialiased`}
            >
                <header 
                style={{
                    backgroundColor: 'lightblue',
                    padding: '1rem'
                }}>
                <p>Header</p>
                </header>
                {children}
            </body>
        </html>
    )
}