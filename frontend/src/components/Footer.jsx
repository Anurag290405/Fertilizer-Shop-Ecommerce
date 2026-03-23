const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-800 text-white py-6 mt-auto">
            <div className="container mx-auto px-4 text-center space-y-1">
                <p className="font-semibold">Fertilizer Shop Pvt. Ltd.</p>
                <p className="text-sm text-gray-300">Soil Health Road, Pune, India | support@fertilizershop.com</p>
                <p className="text-sm text-gray-300">Copyright &copy; {currentYear} Fertilizer Shop. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
