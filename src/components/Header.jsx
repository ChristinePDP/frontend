const Header = ({name, course}) => {
    return (
        <header className="bg-blue-500 flex justify-between items-center p-4 text-black">
            
            <div className="header-logo text-2xl font-bold">
                <h1>Bear Brand</h1>
            </div>

            <div className="flex items-center gap-6">

                <nav>
                    <ul className="header-nav flex gap-4">
                        <li><a href="#home" className="hover:text-gray-200">Home</a></li>
                        <li><a href="#about" className="hover:text-gray-200">About</a></li>
                        <li><a href="#services" className="hover:text-gray-200">Services</a></li>
                        <li><a href="#contact" className="hover:text-gray-200">Contact</a></li>
                    </ul>
                </nav>
                <span className="p-2 bg-blue-300 rounded-xl font-bold">
                    {name} 
                </span>
                
                <p className="p-2 bg-blue-300 rounded-xl font-bold">
                    {course}
                </p>
            </div>
        </header>
    );
}

export default Header;