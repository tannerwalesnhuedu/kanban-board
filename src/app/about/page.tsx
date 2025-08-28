
import Link from 'next/link';
import React from "react";


export default async function AboutPage() {

    const res = await fetch('http://localhost:3000/api/hello');
        const data = await res.json();
        console.log(data);

    
    return (
        <><div>
            <h1>
                About Page
            </h1>
            <p>
                This is the about page telling you about us and our application.
            </p>
            <p>
                If you want to go back to the home page click the button below.
            </p>
        </div>
        <Link href="http://localhost:3000/">
                <button className="homeButton rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]" style={{ padding: '10px 20px', cursor: 'pointer' }}>Home page</button>
            </Link>
            <div>
          <h1>Server response from route.ts file using fetch method</h1>
          <pre>{JSON.stringify(data)}</pre>
        </div>
            </>
    );
}
