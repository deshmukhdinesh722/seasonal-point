function Header() {
    return (
        <header
            className="p-5 
lg:fixed lg:top-0 lg:left-0 lg:right-0 lg:z-50  
                 text-[#ffffff] bg-gradient-to-r from-cyan-500 to-cyan-700

                 flex  transition-all duration-700 "
        >
            <p
                className="text-3xl"
                style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
            >
                सिझनल पॉइंट <br />
                <p className="text-[15px] font-extralight">
                    वाढदिवस व सजावटीचे सर्व साहित्य होलसेल व रिटेल
                </p>
           
             </p>
          

        </header>
    )
}

export default Header
